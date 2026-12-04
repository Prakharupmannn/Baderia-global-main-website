import { readStore } from "@/lib/admin/store";
import CollectionModuleClient from "@/components/admin/CollectionModuleClient";

export const dynamic = "force-dynamic";

export default function AdminDepartmentsPage() {
  const store = readStore();

  return (
    <CollectionModuleClient
      collection="departments"
      title="Academic Departments"
      subtitle="Manage BGIEM academic departments, Heads of Department (HODs), visions, and laboratory counts."
      initialItems={store.departments || []}
      addButtonLabel="Add Department"
      searchKeys={["name", "shortName", "hodName", "hodEmail", "tagline"]}
      columns={[
        { key: "shortName", label: "Code", type: "badge", tone: "blue" },
        { key: "name", label: "Department Name", subKey: "tagline" },
        { key: "hodName", label: "Head of Department", subKey: "hodEmail" },
        { key: "facultyCount", label: "Faculty" },
        { key: "labsCount", label: "Labs" },
      ]}
      formFields={[
        { name: "name", label: "Department Full Name", required: true, fullWidth: true },
        { name: "shortName", label: "Short Code", required: true, placeholder: "e.g. CSE" },
        { name: "tagline", label: "Tagline", placeholder: "Department motto or tagline" },
        { name: "hodName", label: "HOD Name", placeholder: "e.g. Prof. Saurabh Sharma" },
        { name: "hodEmail", label: "HOD Email", type: "email", placeholder: "hod@global.org.in" },
        { name: "hodDesignation", label: "HOD Designation" },
        { name: "hodExperience", label: "HOD Experience" },
        { name: "facultyCount", label: "Faculty Count", type: "number" },
        { name: "labsCount", label: "Laboratory Count", type: "number" },
        { name: "vision", label: "Department Vision", type: "textarea", fullWidth: true },
        {
          name: "programsOffered",
          label: "Programs Offered (one per line)",
          type: "tags",
          fullWidth: true,
        },
      ]}
    />
  );
}

