import type { Metadata } from "next";
import { Suspense } from "react";
import { CarsManager } from "@/components/admin/cars-manager";
import { readStore } from "@/lib/store";

export const metadata: Metadata = { title: "Fleet Management" };

export default function CarsAdminPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <p className="label text-accent">Content</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight">Fleet</h2>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Manage the vehicles shown on the public site. Add, edit, or remove
        units and upload photos. Daily rates are used for internal booking estimates
        and booking estimates.
      </p>
      <div className="mt-8">
        <Suspense fallback={<div role="status" className="h-80 animate-pulse rounded-xl border border-line bg-surface">Loading fleet…</div>}>
          <CarsContent />
        </Suspense>
      </div>
    </div>
  );
}

async function CarsContent() {
  const { cars } = await readStore();
  return <CarsManager initialCars={cars} />;
}
