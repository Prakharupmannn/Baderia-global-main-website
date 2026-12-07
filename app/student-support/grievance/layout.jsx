import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/student-support/grievance");

export default function GrievanceLayout({ children }) {
  return children;
}

