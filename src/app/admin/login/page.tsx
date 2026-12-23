import { redirect } from "next/navigation";
import { getAuthenticatedAdmin } from "@/lib/security/session";
import { AdminLoginForm } from "@/features/admin/AdminLoginForm";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Sign In | Joseph Muiruri",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const admin = await getAuthenticatedAdmin();
  if (admin) {
    redirect("/admin");
  }

  return (
    <div className="min-h-[70vh] bg-background py-16">
      <div className="container">
        <AdminLoginForm />
      </div>
    </div>
  );
}
