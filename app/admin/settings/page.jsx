import { readStore } from "@/lib/admin/store";
import AdminSettingsClient from "@/components/admin/AdminSettingsClient";

export const dynamic = "force-dynamic";

export default function AdminSettingsPage() {
  const store = readStore();
  return <AdminSettingsClient activityLogs={store.activityLogs || []} />;
}

