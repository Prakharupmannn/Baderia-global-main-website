import { readStore } from "@/lib/admin/store";
import MultiCollectionTabsClient from "@/components/admin/MultiCollectionTabsClient";

export const dynamic = "force-dynamic";

export default function AdminFeesPage() {
  const store = readStore();
  const feeSchedule = store.feeSchedule || [];
  const scholarships = store.scholarships || [];

  return (
    <MultiCollectionTabsClient
      tabs={[
        {
          key: "fee-schedule",
          label: "AFRC Fee Structure",
          count: feeSchedule.length,
          collection: "feeSchedule",
          title: "AFRC Regulated Fee Structure",
          subtitle:
            "Manage tuition fee norms regulated by the Admission & Fee Regulatory Committee (AFRC), Madhya Pradesh.",
          initialItems: feeSchedule,
          addButtonLabel: "Add Fee Entry",
          noticeBanner: (
            <span>
              <strong>Payment Records Status:</strong> Online payment gateway
              records are not configured in the current website (no fake
              payment transactions are displayed). Fees are regulated per AFRC
              MP norms with UPI/NEFT/RTGS/DD acceptance at the Accounts Office.
            </span>
          ),
          searchKeys: ["course", "shortName", "level", "tuitionNorm"],
          columns: [
            { key: "course", label: "Programme & Discipline", subKey: "level" },
            { key: "duration", label: "Duration" },
            { key: "intake", label: "Approved Intake", type: "badge", tone: "cyan" },
            { key: "tuitionNorm", label: "Annual Tuition Norms", type: "badge", tone: "emerald" },
          ],
          formFields: [
            { name: "course", label: "Programme Title", required: true, fullWidth: true },
            { name: "shortName", label: "Short Name" },
            { name: "level", label: "Academic Level" },
            { name: "duration", label: "Duration", required: true },
            { name: "intake", label: "Approved Intake" },
            {
              name: "tuitionNorm",
              label: "Annual Tuition Norm",
              defaultValue: "As per AFRC MP norms",
            },
            {
              name: "scholarshipEligible",
              label: "Scholarship Eligibility",
              defaultValue: "Yes (MP Post-Matric / MPTAAS / AICTE)",
            },
          ],
        },
        {
          key: "scholarships",
          label: "Scholarships & Schemes",
          count: scholarships.length,
          collection: "scholarships",
          title: "Government & Institutional Scholarships",
          subtitle:
            "Manage MP State Post-Matric (MPTAAS) and AICTE Pragati / Saksham scholarship facilitation records.",
          initialItems: scholarships,
          addButtonLabel: "Add Scholarship",
          searchKeys: ["name", "authority", "portal", "benefit"],
          columns: [
            { key: "name", label: "Scholarship Scheme", subKey: "authority" },
            { key: "benefit", label: "Benefit" },
            { key: "portal", label: "Portal", type: "badge", tone: "blue" },
            { key: "status", label: "Status", type: "badge", tone: "emerald" },
          ],
          formFields: [
            { name: "name", label: "Scheme Name", required: true, fullWidth: true },
            { name: "authority", label: "Sanctioning Authority", required: true, fullWidth: true },
            { name: "benefit", label: "Benefit Details", fullWidth: true },
            { name: "portal", label: "Application Portal" },
            {
              name: "status",
              label: "Status",
              type: "select",
              defaultValue: "Active",
              options: ["Active", "Upcoming", "Closed"],
            },
          ],
        },
      ]}
    />
  );
}

