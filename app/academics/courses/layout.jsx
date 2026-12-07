import JsonLd from "@/components/seo/JsonLd";
import { getPageSeo } from "@/lib/seo/pageMetadata";
import { INSTITUTION_NAME, SITE_URL } from "@/lib/seo/siteConfig";
import { programsData } from "@/lib/data/programsData";

export const metadata = getPageSeo("/academics/courses");

const coursesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `Academic Courses at ${INSTITUTION_NAME}`,
  itemListElement: programsData.map((course, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    item: {
      "@type": "Course",
      name: course.name,
      description: course.overview,
      provider: {
        "@type": "EducationalOrganization",
        name: INSTITUTION_NAME,
        sameAs: SITE_URL,
      },
    },
  })),
};

export default function CoursesCatalogLayout({ children }) {
  return (
    <>
      <JsonLd data={coursesSchema} />
      {children}
    </>
  );
}
