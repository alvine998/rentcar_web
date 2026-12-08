import { NextResponse } from "next/server";
import { readStore, writeStore, type StoredPackage } from "@/lib/store";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const patch = (await request.json()) as Partial<StoredPackage>;
  const store = await readStore();
  const index = store.packages.findIndex((pkg) => pkg.slug === slug);
  if (index === -1) return NextResponse.json({ error: "Package not found." }, { status: 404 });
  const packages = [...store.packages];
  packages[index] = { ...packages[index], ...patch, slug };
  await writeStore({ ...store, packages }, "packages");
  return NextResponse.json(packages[index]);
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const store = await readStore();
  if (!store.packages.some((pkg) => pkg.slug === slug)) {
    return NextResponse.json({ error: "Package not found." }, { status: 404 });
  }
  await writeStore({ ...store, packages: store.packages.filter((pkg) => pkg.slug !== slug) }, "packages");
  return NextResponse.json({ success: true });
}
