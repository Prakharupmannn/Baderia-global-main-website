import { readStore } from "@/lib/admin/store";
import MultiCollectionTabsClient from "@/components/admin/MultiCollectionTabsClient";

export const dynamic = "force-dynamic";

export default function AdminEnquiriesPage() {
  const store = readStore();
  const admissionEnquiries = store.admissionEnquiries || [];
  const contactMessages = store.contactMessages || [];
  const courseNames = (store.courses || []).map((c) => c.name);

  return (
    <MultiCollectionTabsClient
      tabs={[
        {
          key: "admission-enquiries",
          label: "Admission Enquiries",
          count: admissionEnquiries.length,
          collection: "admissionEnquiries",
          title: "Admission Enquiries",
          subtitle: "Track prospective student counseling callbacks and course enquiries.",
          initialItems: admissionEnquiries,
          addButtonLabel: "Add Enquiry",
          emptyMessage:
            "No admission enquiries recorded yet. Log enquiries manually or connect public forms to /api/admin/collections/admissionEnquiries.",
          searchKeys: ["name", "phone", "email", "course", "city", "status"],
          filters: [
            {
              key: "status",
              label: "Status",
              options: ["New", "Contacted", "Counseling Scheduled", "Closed"],
            },
          ],
          columns: [
            { key: "name", label: "Prospective Student", subKey: "city" },
            { key: "phone", label: "Contact", subKey: "email" },
            { key: "course", label: "Interested Course" },
            { key: "status", label: "Status", type: "badge", tone: "blue" },
          ],
          formFields: [
            { name: "name", label: "Student Name", required: true },
            { name: "phone", label: "Phone Number", required: true },
            { name: "email", label: "Email Address", type: "email" },
            { name: "city", label: "City / District" },
            {
              name: "course",
              label: "Interested Course",
              type: "select",
              options: courseNames,
            },
            {
              name: "status",
              label: "Follow-up Status",
              type: "select",
              defaultValue: "New",
              options: ["New", "Contacted", "Counseling Scheduled", "Closed"],
            },
            { name: "message", label: "Enquiry Notes", type: "textarea", fullWidth: true },
          ],
        },
        {
          key: "contact-messages",
          label: "Contact & Grievance Messages",
          count: contactMessages.length,
          collection: "contactMessages",
          title: "Contact & Support Messages",
          subtitle: "Manage general campus desk messages and grievance follow-ups.",
          initialItems: contactMessages,
          addButtonLabel: "Log Message",
          emptyMessage:
            "No contact or grievance messages logged yet.",
          searchKeys: ["name", "email", "phone", "subject", "status"],
          filters: [
            {
              key: "status",
              label: "Status",
              options: ["Open", "In Review", "Resolved"],
            },
          ],
          columns: [
            { key: "name", label: "Sender", subKey: "email" },
            { key: "subject", label: "Subject", subKey: "message" },
            { key: "phone", label: "Phone" },
            { key: "status", label: "Status", type: "badge", tone: "emerald" },
          ],
          formFields: [
            { name: "name", label: "Sender Name", required: true },
            { name: "subject", label: "Subject / Category", required: true },
            { name: "phone", label: "Phone Number" },
            { name: "email", label: "Email Address", type: "email" },
            {
              name: "status",
              label: "Resolution Status",
              type: "select",
              defaultValue: "Open",
              options: ["Open", "In Review", "Resolved"],
            },
            { name: "message", label: "Message Details", type: "textarea", fullWidth: true },
          ],
        },
      ]}
    />
  );
}

