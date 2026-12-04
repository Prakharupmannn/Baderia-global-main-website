import PageHeader from "@/components/common/PageHeader";
import NaacClient from "@/components/pages/NaacClient";

export const metadata = {
  title: "NAAC Accredited (B+ Grade, CGPA 2.61) | BGIEM Jabalpur",
  description:
    "Official NAAC Accreditation Certificate (B+ Grade, CGPA 2.61, valid until August 07, 2030), Self Study Report (SSR), DVV clarifications, and Criteria I-VII documents for BGIEM.",
};

export default function NaacPage() {
  return (
    <>
      <PageHeader
        badge="Quality Assurance"
        title="NAAC Accredited"
        subtitle="Baderia Global Institute of Engineering & Management is accredited by NAAC with B+ Grade (CGPA 2.61 on 4-point scale), valid up to August 07, 2030."
        breadcrumbs={[
          { label: "Admissions", href: "/admissions" },
          { label: "NAAC Accredited" },
        ]}
      />
      <NaacClient />
    </>
  );
}

