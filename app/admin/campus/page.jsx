import { readStore } from "@/lib/admin/store";
import CollectionModuleClient from "@/components/admin/CollectionModuleClient";

export const dynamic = "force-dynamic";

export default function AdminCampusPage() {
  const store = readStore();

  return (
    <CollectionModuleClient
      collection="facilities"
      title="Campus, Infrastructure, Hostel & Transport"
      subtitle="Manage BGIEM's 45+ acre campus facilities: Library, Engineering Labs, Wi-Fi, NCC, Sports, Cafeteria, Bus Fleet, and Hostel."
      initialItems={store.facilities || []}
      addButtonLabel="Add Facility"
      searchKeys={["title", "tagline", "description", "timings"]}
      columns={[
        { key: "title", label: "Facility / Wing", subKey: "tagline" },
        { key: "timings", label: "Operating Hours" },
        { key: "slug", label: "Route Slug", type: "badge", tone: "cyan" },
      ]}
      formFields={[
        { name: "title", label: "Facility Title", required: true, fullWidth: true },
        { name: "tagline", label: "Tagline", fullWidth: true },
        { name: "slug", label: "Slug (e.g. library, hostel, transport)" },
        { name: "timings", label: "Operating Timings" },
        { name: "image", label: "Image Path", placeholder: "/images/facilities/library.jpg" },
        { name: "icon", label: "Icon Name", placeholder: "BookOpen, Cpu, Bus, Home" },
        { name: "description", label: "Description", type: "textarea", fullWidth: true },
        {
          name: "features",
          label: "Key Features (one per line)",
          type: "tags",
          fullWidth: true,
        },
      ]}
    />
  );
}

