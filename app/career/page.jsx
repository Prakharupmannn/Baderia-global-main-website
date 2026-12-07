import CareerClient from "@/components/pages/CareerClient";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/career");

export default function CareerPage() {
  return <CareerClient />;
}

