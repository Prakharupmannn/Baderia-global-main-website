import TcsInvigilatorClient from "@/components/pages/TcsInvigilatorClient";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/tcs-invigilator");

export default function TcsInvigilatorPage() {
  return <TcsInvigilatorClient />;
}

