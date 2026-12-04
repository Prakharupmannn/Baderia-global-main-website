import PageHeader from "@/components/common/PageHeader";
import StudentVerificationClient from "@/components/pages/StudentVerificationClient";
import { studentVerificationData } from "@/lib/data/extraPagesData";

export const metadata = {
  title: "Student & Document Verification Request | BGIEM Jabalpur",
  description:
    "Official academic document and background verification request portal for employers and verification agencies at Baderia Global Engineering College.",
};

export default function StudentVerificationPage() {
  return (
    <>
      <PageHeader
        badge="Registrar & Examination Cell"
        title="Student Verification"
        subtitle={studentVerificationData.subtitle}
        breadcrumbs={[
          { label: "Admissions", href: "/admissions" },
          { label: "Student Verification" },
        ]}
      />
      <StudentVerificationClient />
    </>
  );
}

