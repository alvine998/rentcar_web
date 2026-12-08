"use client";

import { useState } from "react";
import { ArrowUpRight, CalendarCheck, Check } from "lucide-react";
import type { PublicCar, PublicPackage } from "@/lib/public-catalog";
import type { Dictionary, Locale } from "@/lib/i18n";
import { getSiteCopy } from "@/lib/site";

export function BookingForm({
  locale, form, packages, cars, initialPackage, initialCar, initialNotes, today,
}: {
  locale: Locale;
  form: Dictionary["contact"]["form"];
  packages: Pick<PublicPackage, "slug" | "name">[];
  cars: Pick<PublicCar, "slug" | "brand" | "name" | "packages">[];
  initialPackage: string;
  initialCar: string;
  initialNotes: string;
  today: string;
}) {
  const t = getSiteCopy(locale).booking;
  const [reference, setReference] = useState("");
  const [pkg, setPkg] = useState(initialPackage);
  const [car, setCar] = useState(initialCar);
  const [driver, setDriver] = useState(initialPackage === "premium" || initialPackage === "vip" ? "with-driver" : "");
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const carOptions = cars.filter((item) => item.packages.some((tier) => tier === pkg));

  function onPackageChange(value: string) {
    setPkg(value);
    setDriver(value === "premium" || value === "vip" ? "with-driver" : "");
    if (!cars.some((item) => item.slug === car && item.packages.some((tier) => tier === value))) {
      setCar("");
    }
  }

  if (reference) {
    return (
      <div className="rounded-xl border border-line bg-surface p-6 sm:p-8" role="status">
        <Check className="mb-3 text-accent" size={28} aria-hidden />
        <h3 className="text-xl font-semibold">{form.success.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{form.success.description}</p>
        <p className="mt-4 text-sm font-semibold">{t.reference} <span className="ml-1 font-mono">{reference}</span></p>
      </div>
    );
  }

  return (
    <form
      className="grid gap-5 rounded-xl border border-line bg-surface p-5 sm:grid-cols-2 sm:p-8"
      onSubmit={async (event) => {
        event.preventDefault();
        if (submitting) return;
        const data = new FormData(event.currentTarget);
        setSubmitting(true);
        setSubmitError("");
        try {
          const response = await fetch("/api/bookings", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: data.get("name"),
              phone: data.get("phone"),
              carSlug: car,
              package: pkg,
              driver: driver === "with-driver",
              pickup,
              ret: dropoff,
              location: data.get("location"),
              notes: data.get("notes"),
            }),
          });
          if (!response.ok) throw new Error(t.error);
          const result = (await response.json()) as { id: string };
          setReference(result.id);
        } catch {
          setSubmitError(t.error);
        } finally {
          setSubmitting(false);
        }
      }}
    >
      <Field label={form.fields.name}>
        <input
          required
          type="text"
          autoComplete="name"
          maxLength={120}
          name="name"
          placeholder={form.placeholders.name}
          className="input"
        />
      </Field>
      <Field label={form.fields.phone}>
        <input
          required
          type="tel"
          autoComplete="tel"
          maxLength={40}
          name="phone"
          placeholder={form.placeholders.phone}
          className="input"
        />
      </Field>
      <Field label={form.fields.package}>
        <select
          required
          name="package"
          value={pkg}
          onChange={(e) => onPackageChange(e.target.value)}
          className="input"
        >
          <option value="" disabled>
            {form.placeholders.package}
          </option>
          {packages.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.name}
            </option>
          ))}
        </select>
      </Field>
      <Field label={form.fields.driver}>
        <select required name="driver" value={driver} onChange={(event) => setDriver(event.target.value)} className="input">
          <option value="" disabled>
            {form.placeholders.driver}
          </option>
          <option value="with-driver">
            {form.driverOptions.withDriver}
          </option>
          <option value="no-driver">{form.driverOptions.noDriver}</option>
        </select>
      </Field>
      <Field label={form.fields.car} className="sm:col-span-2">
        <select
          required
          name="car"
          value={car}
          disabled={!pkg}
          onChange={(e) => setCar(e.target.value)}
          className="input disabled:cursor-not-allowed disabled:bg-paper disabled:text-muted"
        >
          <option value="" disabled>
            {pkg ? form.placeholders.car : form.placeholders.carFirst}
          </option>
          {carOptions.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.brand} {c.name}
            </option>
          ))}
        </select>
      </Field>
      <Field label={form.fields.pickupDate}>
        <input
          required
          type="date"
          name="pickup_date"
          min={today}
          value={pickup}
          onChange={(e) => {
            setPickup(e.target.value);
            if (dropoff && e.target.value > dropoff) setDropoff("");
          }}
          className="input"
        />
      </Field>
      <Field label={form.fields.returnDate}>
        <input
          required
          type="date"
          name="return_date"
          min={pickup || today}
          value={dropoff}
          onChange={(e) => setDropoff(e.target.value)}
          className="input"
        />
      </Field>
      <Field label={form.fields.location} className="sm:col-span-2">
        <input
          required
          type="text"
          name="location"
          maxLength={240}
          placeholder={form.placeholders.location}
          className="input"
        />
      </Field>
      <Field label={form.fields.notes} className="sm:col-span-2">
        <textarea
          name="notes"
          defaultValue={initialNotes}
          maxLength={1200}
          rows={4}
          placeholder={form.placeholders.notes}
          className="input resize-y"
        />
      </Field>

      <div className="sm:col-span-2">
        <div className="mb-4 flex items-start gap-3 rounded-lg border border-line bg-paper p-4 text-sm leading-relaxed text-muted">
          <CalendarCheck size={20} className="shrink-0 text-accent" aria-hidden />
          <span>{form.note}</span>
        </div>
        <button type="submit" disabled={submitting} className="site-button site-button-dark max-sm:w-full">
          {submitting ? t.sending : form.submit} <ArrowUpRight size={17} aria-hidden />
        </button>
        {submitError && <p role="alert" className="mt-3 text-sm text-red-700">{submitError}</p>}
      </div>
    </form>
  );
}

function Field({
  label, className = "", children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={`block min-w-0 ${className}`}>
      <span className="mb-2 block text-sm font-semibold">{label}</span>
      {children}
    </label>
  );
}
