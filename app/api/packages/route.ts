import { NextResponse } from "next/server";
import { toPublicPackage } from "@/lib/public-catalog";
import { readStore, writeStore, type StoredPackage } from "@/lib/store";

export async function GET() {
  const store = await readStore();
  return NextResponse.json(store.packages.map(toPublicPackage));
}

export async function POST(request: Request) {
  const pkg = (await request.json()) as StoredPackage;
  if (!pkg?.slug || !pkg.name) {
    return NextResponse.json({ error: "slug and name are required." }, { status: 400 });
  }
  const store = await readStore();
  if (store.packages.some((item) => item.slug === pkg.slug)) {
    return NextResponse.json({ error: "A package with this slug already exists." }, { status: 409 });
  }
  await writeStore({ ...store, packages: [...store.packages, pkg] }, "packages");
  return NextResponse.json(pkg, { status: 201 });
}
