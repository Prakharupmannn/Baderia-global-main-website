import PageHeader from "@/components/common/PageHeader";
import TcsInvigilatorClient from "@/components/pages/TcsInvigilatorClient";
import { tcsInvigilatorData } from "@/lib/data/extraPagesData";

export const metadata = {
  title: "TCS iON Invigilator Registration | BGIEM Jabalpur",
  description:
    "Official TCS iON Exam Invigilator registration form, eligibility fields, and document upload checklist for Baderia Global Engineering College.",
};

export default function TcsInvigilatorPage() {
  return (
    <>
      <PageHeader
        badge="Examination Cell"
        title="TCS iON Invigilator"
        subtitle={tcsInvigilatorData.subtitle}
        breadcrumbs={[
          { label: "Admissions", href: "/admissions" },
          { label: "TCS Invigilator" },
        ]}
      />
      <TcsInvigilatorClient />
    </>
  );
}

