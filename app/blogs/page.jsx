import PageHeader from "@/components/common/PageHeader";
import BlogsClient from "@/components/pages/BlogsClient";

export const metadata = {
  title: "Academic Blogs & Articles | Baderia Global Engineering College",
  description:
    "Explore institutional blogs, academic perspectives on AI and digital education, and campus insights from BGIEM Jabalpur.",
};

export default function BlogsPage() {
  return (
    <>
      <PageHeader
        badge="Academic News & Insights"
        title="BGIEM Campus Blogs"
        subtitle="Explore institutional stories, computer science insights, and academic perspectives from Baderia Global Institute of Engineering & Management."
        breadcrumbs={[
          { label: "Admissions", href: "/admissions" },
          { label: "Blogs" },
        ]}
      />
      <BlogsClient />
    </>
  );
}

