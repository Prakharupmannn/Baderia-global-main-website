import { requireAdminSession } from "@/lib/admin/auth";
import AdminLayout from "@/components/admin/AdminLayout";

export const metadata = {
  title: "Admin Dashboard | Baderia Global Engineering College",
  description: "BGIEM University Management & Administration Dashboard.",
};

export const dynamic = "force-dynamic";

export default async function AdminRootLayout({ children }) {
  const session = await requireAdminSession();

  return <AdminLayout user={session}>{children}</AdminLayout>;
}

