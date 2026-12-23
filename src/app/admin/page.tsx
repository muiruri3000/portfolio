import { redirect } from "next/navigation";
import { getAuthenticatedAdmin } from "@/lib/security/session";
import { AdminDashboard } from "@/features/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin CMS | Joseph Muiruri",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  return <AdminDashboard adminEmail={admin.email} adminName={admin.name} />;
}
