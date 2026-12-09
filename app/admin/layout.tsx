import type { Metadata } from "next";
import { connection } from "next/server";
import "../globals.css";
import { AdminShell } from "@/components/admin/shell";

export const metadata: Metadata = {
  title: {
    default: "Admin Console",
    template: "%s — ANWA TRANS Admin",
  },
  robots: { index: false, follow: false },
};

export const instant = false;

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="admin-site min-h-full bg-paper text-ink">
        <AdminShell>{children}</AdminShell>
      </body>
    </html>
  );
}
