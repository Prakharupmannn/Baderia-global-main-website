import { readStore } from "@/lib/admin/store";
import WebsiteContentClient from "@/components/admin/WebsiteContentClient";

export const dynamic = "force-dynamic";

export default function AdminWebsitePage() {
  const store = readStore();
  return <WebsiteContentClient initialContent={store.websiteContent || {}} />;
}

