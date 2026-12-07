import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/gallery");

export default function GalleryLayout({ children }) {
  return children;
}

