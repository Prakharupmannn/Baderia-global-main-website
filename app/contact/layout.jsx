import { getPageSeo } from "@/lib/seo/pageMetadata";
import JsonLd from "@/components/seo/JsonLd";
import { INSTITUTION_NAME, SITE_URL } from "@/lib/seo/siteConfig";
import { collegeData } from "@/lib/data/collegeData";

export const metadata = getPageSeo("/contact");

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: `Contact ${INSTITUTION_NAME}`,
  url: `${SITE_URL}/contact`,
  mainEntity: {
    "@type": "EducationalOrganization",
    name: INSTITUTION_NAME,
    telephone: collegeData.contact.phones[0],
    email: collegeData.contact.emails.admissions,
    address: {
      "@type": "PostalAddress",
      streetAddress: collegeData.contact.address.campus,
      addressLocality: collegeData.contact.address.city,
      addressRegion: collegeData.contact.address.state,
      postalCode: collegeData.contact.address.pincode,
      addressCountry: "IN",
    },
  },
};

export default function ContactLayout({ children }) {
  return (
    <>
      <JsonLd data={contactSchema} />
      {children}
    </>
  );
}

