import AlumniClient from "@/components/pages/AlumniClient";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/alumni");

export default function AlumniPage() {
  return <AlumniClient />;
}

