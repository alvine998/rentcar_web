import "server-only";

import { connection } from "next/server";
import mysql from "mysql2/promise";
import { CARS, PACKAGES, type Car, type PackageTier, type RentalPackage } from "./data";
import { BOOKINGS, type Booking } from "./admin-data";
import { en } from "./i18n/en";

export type StoredPackage = Omit<RentalPackage, "slug"> & {
  slug: string;
  includes: string[];
};
export type Store = {
  cars: Car[];
  packages: StoredPackage[];
  bookings: Booking[];
};

const seed: Store = {
  cars: CARS,
  packages: PACKAGES.map((pkg) => ({
    ...pkg,
    includes: en.packageContent[pkg.slug as PackageTier].includes,
  })),
  bookings: BOOKINGS,
};

let cache: Store | null = null;
let pool: mysql.Pool | null = null;
let databaseReady: Promise<void> | null = null;

const database = process.env.MYSQL_DATABASE ?? "rentcar";
const connectionDatabase = process.env.MYSQL_CONNECTION_DATABASE ?? database;
const databaseIdentifier = `\`${database.replaceAll("`", "``")}\``;
const useTls = process.env.MYSQL_SSL === "true";
const password = process.env.MYSQL_PASSWORD ?? "";
const connectionOptions: mysql.ConnectionOptions = {
  host: process.env.MYSQL_HOST ?? "127.0.0.1",
  port: Number(process.env.MYSQL_PORT ?? 3306),
  user: process.env.MYSQL_USER ?? "root",
  password,
  ssl: useTls ? { rejectUnauthorized: true, verifyIdentity: true } : undefined,
};

function getPool(): mysql.Pool {
  if (!pool) {
    pool = mysql.createPool({
      ...connectionOptions,
      database: connectionDatabase,
      waitForConnections: true,
      connectionLimit: 10,
    });
  }
  return pool;
}

function tableName(collection: keyof Store): string {
  return `${databaseIdentifier}.\`${collection}\``;
}

async function createDatabase(connection: mysql.Connection): Promise<void> {
  await connection.query(
    `CREATE DATABASE IF NOT EXISTS ${databaseIdentifier} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
  );
}

async function hasInitializedTables(connection: mysql.PoolConnection): Promise<boolean> {
  const [tables] = await connection.execute<mysql.RowDataPacket[]>(
    `SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA = ? AND TABLE_NAME IN (?, ?, ?)`,
    [database, "cars", "packages", "bookings"],
  );
  return tables.length === 3;
}

async function ensureDatabase(): Promise<void> {
  if (useTls && !password) throw new Error("Set MYSQL_PASSWORD to connect to MySQL over TLS.");

  if (!databaseReady) {
    databaseReady = (async () => {
      const pooled = await getPool().getConnection().catch(async (error: NodeJS.ErrnoException) => {
        if (error.code !== "ER_BAD_DB_ERROR" || connectionDatabase !== database) throw error;

        const bootstrap = await mysql.createConnection(connectionOptions);
        try {
          await createDatabase(bootstrap);
        } finally {
          await bootstrap.end();
        }
        return getPool().getConnection();
      });
      try {
        if (connectionDatabase !== database) {
          const [schemas] = await pooled.execute<mysql.RowDataPacket[]>(
            "SELECT SCHEMA_NAME FROM INFORMATION_SCHEMA.SCHEMATA WHERE SCHEMA_NAME = ?",
            [database],
          );
          if (schemas.length === 0) await createDatabase(pooled);
        }
        if (!(await hasInitializedTables(pooled))) {
          await initDatabase(pooled);
        }
      } finally {
        pooled.release();
      }
    })().catch((error: unknown) => {
      databaseReady = null;
      throw error;
    });
  }
  await databaseReady;
}

function parseJson<T>(value: T | string): T {
  return typeof value === "string" ? (JSON.parse(value) as T) : value;
}

async function initDatabase(connection: mysql.PoolConnection): Promise<void> {
  await connection.query(`
    CREATE TABLE IF NOT EXISTS ${tableName("cars")} (
      slug VARCHAR(191) PRIMARY KEY,
      data JSON NOT NULL
    )
  `);
  await connection.query(`
    CREATE TABLE IF NOT EXISTS ${tableName("packages")} (
      slug VARCHAR(191) PRIMARY KEY,
      data JSON NOT NULL
    )
  `);
  await connection.query(`
    CREATE TABLE IF NOT EXISTS ${tableName("bookings")} (
      id VARCHAR(191) PRIMARY KEY,
      data JSON NOT NULL
    )
  `);

  for (const car of CARS) {
    await connection.execute(
      `INSERT IGNORE INTO ${tableName("cars")} (slug, data) VALUES (?, CAST(? AS JSON))`,
      [car.slug, JSON.stringify(car)],
    );
  }
  for (const pkg of seed.packages) {
    await connection.execute(
      `INSERT IGNORE INTO ${tableName("packages")} (slug, data) VALUES (?, CAST(? AS JSON))`,
      [pkg.slug, JSON.stringify(pkg)],
    );
  }
  for (const booking of seed.bookings) {
    await connection.execute(
      `INSERT IGNORE INTO ${tableName("bookings")} (id, data) VALUES (?, CAST(? AS JSON))`,
      [booking.id, JSON.stringify(booking)],
    );
  }
}

export async function readStore(options?: { requestTime?: boolean }): Promise<Store> {
  if (options?.requestTime === false) return seed;
  await connection();
  if (useTls && !password) return seed;

  try {
    await ensureDatabase();
    const [cars, packages, bookings] = await Promise.all([
      getPool().query<mysql.RowDataPacket[]>(`SELECT data FROM ${tableName("cars")}`),
      getPool().query<mysql.RowDataPacket[]>(`SELECT data FROM ${tableName("packages")}`),
      getPool().query<mysql.RowDataPacket[]>(`SELECT data FROM ${tableName("bookings")}`),
    ]);
    return {
      cars: cars[0].map((row) => parseJson<Car>(row.data)),
      packages: packages[0].map((row) => parseJson<StoredPackage>(row.data)),
      bookings: bookings[0].map((row) => parseJson<Booking>(row.data)),
    };
  } catch (error) {
    if (useTls) throw error;
    return cache ?? seed;
  }
}

export async function insertBooking(booking: Booking) {
  await ensureDatabase();
  await getPool().execute(
    `INSERT INTO ${tableName("bookings")} (id, data) VALUES (?, CAST(? AS JSON))`,
    [booking.id, JSON.stringify(booking)],
  );
}

export async function updateBooking(booking: Booking) {
  await ensureDatabase();
  await getPool().execute(
    `UPDATE ${tableName("bookings")} SET data = CAST(? AS JSON) WHERE id = ?`,
    [JSON.stringify(booking), booking.id],
  );
}

export async function writeStore(store: Store, collection: "cars" | "packages"): Promise<Store> {
  await connection();
  try {
    await ensureDatabase();
    const pooled = await getPool().getConnection();
    const table = tableName(collection);
    try {
      await pooled.beginTransaction();
      await pooled.query(`DELETE FROM ${table}`);
      for (const item of store[collection]) {
        await pooled.execute(
          `INSERT INTO ${table} (slug, data) VALUES (?, CAST(? AS JSON))`,
          [item.slug, JSON.stringify(item)],
        );
      }
      await pooled.commit();
    } catch (error) {
      await pooled.rollback();
      throw error;
    } finally {
      pooled.release();
    }
  } catch (error) {
    if (useTls) throw error;
    cache = store;
  }
  return store;
}
