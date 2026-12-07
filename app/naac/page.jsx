import NaacClient from "@/components/pages/NaacClient";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/naac");

export default function NaacPage() {
  return <NaacClient />;
}

