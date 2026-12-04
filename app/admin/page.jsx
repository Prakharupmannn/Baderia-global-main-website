import { getDashboardSnapshot } from "@/lib/admin/store";
import DashboardHomeClient from "@/components/admin/DashboardHomeClient";

export const dynamic = "force-dynamic";

export default function AdminDashboardPage() {
  const snapshot = getDashboardSnapshot();
  return <DashboardHomeClient snapshot={snapshot} />;
}

