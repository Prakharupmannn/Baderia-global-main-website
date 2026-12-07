import BlogsClient from "@/components/pages/BlogsClient";
import { getPageSeo } from "@/lib/seo/pageMetadata";

export const metadata = getPageSeo("/blogs");

export default function BlogsPage() {
  return <BlogsClient />;
}

