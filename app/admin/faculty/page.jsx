import { readStore } from "@/lib/admin/store";
import CollectionModuleClient from "@/components/admin/CollectionModuleClient";

export const dynamic = "force-dynamic";

export default function AdminFacultyPage() {
  const store = readStore();
  const faculty = store.faculty || [];
  const departments = Array.from(
    new Set(faculty.map((f) => f.departmentName).filter(Boolean))
  );
  const types = Array.from(new Set(faculty.map((f) => f.type).filter(Boolean)));

  return (
    <CollectionModuleClient
      collection="faculty"
      title="Faculty & Placement Mentors"
      subtitle="Manage departmental professors, assistant professors, and Training & Placement Cell faculty coordinators."
      initialItems={faculty}
      addButtonLabel="Add Faculty Member"
      searchKeys={["name", "role", "specialization", "departmentName", "email"]}
      filters={[
        { key: "departmentName", label: "Department", options: departments },
        { key: "type", label: "Wing", options: types },
      ]}
      columns={[
        { key: "name", label: "Faculty Name", subKey: "specialization" },
        { key: "role", label: "Designation / Role" },
        { key: "departmentName", label: "Department", type: "badge", tone: "blue" },
        { key: "experience", label: "Experience" },
        { key: "type", label: "Wing", type: "badge", tone: "cyan" },
      ]}
      formFields={[
        { name: "name", label: "Full Name", required: true },
        { name: "role", label: "Designation / Role", required: true },
        {
          name: "departmentName",
          label: "Department / Cell",
          type: "select",
          options: departments.length > 0 ? departments : ["CSE", "Civil", "Mechanical", "ECE", "MBA", "ASH", "Training & Placement Cell"],
        },
        {
          name: "type",
          label: "Faculty Wing",
          type: "select",
          options: ["Academic Faculty", "Placement & Training Team"],
        },
        { name: "specialization", label: "Specialization / Qualifications", fullWidth: true },
        { name: "experience", label: "Teaching / Industry Experience" },
        { name: "email", label: "Institutional Email", type: "email" },
        { name: "phone", label: "Contact Number" },
      ]}
    />
  );
}

