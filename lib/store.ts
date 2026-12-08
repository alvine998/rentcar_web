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

function getPool(): mysql.Pool {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.MYSQL_HOST ?? "127.0.0.1",
      port: Number(process.env.MYSQL_PORT ?? 3306),
      user: process.env.MYSQL_USER ?? "root",
      password: process.env.MYSQL_PASSWORD ?? "",
      database: process.env.MYSQL_DATABASE ?? "rentcar",
      waitForConnections: true,
      connectionLimit: 10,
    });
  }
  return pool;
}

async function ensureDatabase(): Promise<void> {
  if (!databaseReady) {
    databaseReady = (async () => {
      const database = process.env.MYSQL_DATABASE ?? "rentcar";
      const connection = await mysql.createConnection({
        host: process.env.MYSQL_HOST ?? "127.0.0.1",
        port: Number(process.env.MYSQL_PORT ?? 3306),
        user: process.env.MYSQL_USER ?? "root",
        password: process.env.MYSQL_PASSWORD ?? "",
      });
      await connection.query(
        `CREATE DATABASE IF NOT EXISTS \`${database.replace(/[`\\]/g, "")}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
      );
      await connection.end();
      const pooled = await getPool().getConnection();
      try {
        await initDatabase(pooled);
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
    CREATE TABLE IF NOT EXISTS cars (
      slug VARCHAR(191) PRIMARY KEY,
      data JSON NOT NULL
    )
  `);
  await connection.query(`
    CREATE TABLE IF NOT EXISTS packages (
      slug VARCHAR(191) PRIMARY KEY,
      data JSON NOT NULL
    )
  `);
  await connection.query(`
    CREATE TABLE IF NOT EXISTS bookings (
      id VARCHAR(191) PRIMARY KEY,
      data JSON NOT NULL
    )
  `);

  for (const car of CARS) {
    await connection.execute(
      "INSERT IGNORE INTO cars (slug, data) VALUES (?, CAST(? AS JSON))",
      [car.slug, JSON.stringify(car)],
    );
  }
  for (const pkg of seed.packages) {
    await connection.execute(
      "INSERT IGNORE INTO packages (slug, data) VALUES (?, CAST(? AS JSON))",
      [pkg.slug, JSON.stringify(pkg)],
    );
  }
  for (const booking of seed.bookings) {
    await connection.execute(
      "INSERT IGNORE INTO bookings (id, data) VALUES (?, CAST(? AS JSON))",
      [booking.id, JSON.stringify(booking)],
    );
  }
}

export async function readStore(options?: { requestTime?: boolean }): Promise<Store> {
  if (options?.requestTime === false) return seed;
  await connection();

  try {
    await ensureDatabase();
    const [cars, packages, bookings] = await Promise.all([
      getPool().query<mysql.RowDataPacket[]>("SELECT data FROM cars"),
      getPool().query<mysql.RowDataPacket[]>("SELECT data FROM packages"),
      getPool().query<mysql.RowDataPacket[]>("SELECT data FROM bookings"),
    ]);
    return {
      cars: cars[0].map((row) => parseJson<Car>(row.data)),
      packages: packages[0].map((row) => parseJson<StoredPackage>(row.data)),
      bookings: bookings[0].map((row) => parseJson<Booking>(row.data)),
    };
  } catch {
    return cache ?? seed;
  }
}

export async function insertBooking(booking: Booking) {
  await ensureDatabase();
  await getPool().execute(
    "INSERT INTO bookings (id, data) VALUES (?, CAST(? AS JSON))",
    [booking.id, JSON.stringify(booking)],
  );
}

export async function updateBooking(booking: Booking) {
  await ensureDatabase();
  await getPool().execute(
    "UPDATE bookings SET data = CAST(? AS JSON) WHERE id = ?",
    [JSON.stringify(booking), booking.id],
  );
}

export async function writeStore(store: Store, collection: "cars" | "packages"): Promise<Store> {
  await connection();
  try {
    await ensureDatabase();
    const pooled = await getPool().getConnection();
    try {
      await pooled.beginTransaction();
      await pooled.query(`DELETE FROM \`${collection}\``);
      for (const item of store[collection]) {
        await pooled.execute(
          `INSERT INTO \`${collection}\` (slug, data) VALUES (?, CAST(? AS JSON))`,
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
  } catch {
    cache = store;
  }
  return store;
}
