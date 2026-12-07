import { requireAdminSession } from "@/lib/admin/auth";
import AdminLayout from "@/components/admin/AdminLayout";

export const metadata = {
  title: "Admin Dashboard",
  description: "BGIEM Institutional Management & Administration Dashboard.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export const dynamic = "force-dynamic";

export default async function AdminRootLayout({ children }) {
  const session = await requireAdminSession();

  return <AdminLayout user={session}>{children}</AdminLayout>;
}

