import type { Metadata } from "next";
import { CarsManager } from "@/components/admin/cars-manager";
import { readStore } from "@/lib/store";

export const metadata: Metadata = { title: "Fleet Management" };

export default async function CarsAdminPage() {
  const { cars } = await readStore();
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
        <CarsManager initialCars={cars} />
      </div>
    </div>
  );
}
