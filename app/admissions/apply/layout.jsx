import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/admissions/apply");

export default function ApplyLayout({ children }) {
  return children;
}

