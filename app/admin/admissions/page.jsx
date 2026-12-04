import { readStore, parseSeatCount } from "@/lib/admin/store";
import CollectionModuleClient from "@/components/admin/CollectionModuleClient";

export const dynamic = "force-dynamic";

export default function AdminAdmissionsPage() {
  const store = readStore();
  const courses = store.courses || [];
  const totalSeats = courses.reduce((sum, c) => sum + parseSeatCount(c.intake), 0);

  return (
    <CollectionModuleClient
      collection="admissions"
      title="Admissions Management"
      subtitle={`DTE Code 0188 • ${courses.length} active programs with ${totalSeats} approved seats.`}
      initialItems={store.admissions || []}
      addButtonLabel="Log Application"
      emptyMessage="No admission applications recorded yet. Public /admissions/apply currently operates as a static frontend form; you can log and track applications here."
      noticeBanner={
        <span>
          <strong>Public Website Integration Note:</strong> BGIEM&apos;s public{" "}
          <code>/admissions/apply</code> page is currently a client-side form
          (preserved untouched). Any applications logged here are persisted in
          the admin database with zero invented records.
        </span>
      }
      searchKeys={["applicantName", "course", "phone", "email", "category", "status"]}
      filters={[
        {
          key: "status",
          label: "Status",
          options: ["Submitted", "Document Verification", "Shortlisted", "Admitted", "Withdrawn"],
        },
      ]}
      columns={[
        { key: "applicantName", label: "Applicant", subKey: "fatherName" },
        { key: "course", label: "Preferred Course" },
        { key: "phone", label: "Phone", subKey: "email" },
        { key: "category", label: "Category" },
        { key: "status", label: "Status", type: "badge", tone: "cyan" },
      ]}
      formFields={[
        { name: "applicantName", label: "Applicant Full Name", required: true },
        { name: "fatherName", label: "Father's Name" },
        { name: "phone", label: "Phone Number", required: true },
        { name: "email", label: "Email Address", type: "email" },
        {
          name: "course",
          label: "Preferred Course",
          type: "select",
          required: true,
          options: courses.map((c) => c.name),
        },
        {
          name: "category",
          label: "Category",
          type: "select",
          options: ["General (UR)", "OBC", "SC", "ST", "EWS"],
        },
        { name: "qualifyingExam", label: "Qualifying Exam / Score", placeholder: "e.g. Class 12th PCM - 82%" },
        {
          name: "status",
          label: "Application Status",
          type: "select",
          defaultValue: "Submitted",
          options: ["Submitted", "Document Verification", "Shortlisted", "Admitted", "Withdrawn"],
        },
        { name: "notes", label: "Counseling Notes", type: "textarea", fullWidth: true },
      ]}
    />
  );
}

