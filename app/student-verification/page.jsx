import StudentVerificationClient from "@/components/pages/StudentVerificationClient";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/student-verification");

export default function StudentVerificationPage() {
  return <StudentVerificationClient />;
}

