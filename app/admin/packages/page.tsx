import type { Metadata } from "next";
import { PackagesManager } from "@/components/admin/packages-manager";
import { PricingRules } from "@/components/admin/pricing-rules";
import { type PackageTier } from "@/lib/data";
import { readStore } from "@/lib/store";

export const metadata: Metadata = { title: "Package Management" };

export default async function PackagesAdminPage() {
  const { packages } = await readStore();
  const initial = packages.map((p) => ({
    slug: p.slug as PackageTier,
    name: p.name,
    priceFrom: p.priceFrom,
    includes: p.includes,
  }));

  return (
    <div className="mx-auto max-w-6xl">
      <p className="label text-accent">Content</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight">Packages</h2>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Create, edit, or remove rental packages and adjust their starting
        internal rates and public package inclusions. Descriptions appear on the package pages and
        booking form.
      </p>
      <div className="mt-8 space-y-8">
        <PricingRules sampleBase={400000} />
        <PackagesManager initial={initial} />
      </div>
    </div>
  );
}
