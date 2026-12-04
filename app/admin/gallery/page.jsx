import { readStore } from "@/lib/admin/store";
import CollectionModuleClient from "@/components/admin/CollectionModuleClient";

export const dynamic = "force-dynamic";

export default function AdminGalleryPage() {
  const store = readStore();
  const gallery = store.gallery || [];
  const categories = Array.from(
    new Set(
      gallery
        .map((g) => g.category)
        .filter(Boolean)
        .concat(["Campus", "Academics", "Events", "Placements", "NCC", "Sports"])
    )
  );

  return (
    <CollectionModuleClient
      collection="gallery"
      title="Photo Gallery & Media Assets"
      subtitle="Manage curated campus photographs across Campus, Academics, Events, Placements, NCC, and Sports."
      initialItems={gallery}
      addButtonLabel="Add Gallery Photo"
      noticeBanner={
        <span>
          <strong>Media Assets Info:</strong> Photo Gallery records below are
          seeded from <code>lib/data/galleryData.js</code>. Existing campus
          video asset: <code>/videos/global-video.mp4</code> (no dedicated
          multi-video database exists in the current website).
        </span>
      }
      searchKeys={["title", "category", "caption", "image"]}
      filters={[{ key: "category", label: "Category", options: categories }]}
      columns={[
        { key: "image", label: "Photo", type: "image", subKey: "title", sortable: false },
        { key: "category", label: "Category", type: "badge", tone: "cyan" },
        { key: "caption", label: "Caption" },
      ]}
      formFields={[
        { name: "title", label: "Photo Title", required: true, fullWidth: true },
        {
          name: "category",
          label: "Gallery Category",
          type: "select",
          required: true,
          options: categories,
        },
        {
          name: "image",
          label: "Image Path or URL",
          required: true,
          placeholder: "/images/college-image.png",
        },
        { name: "caption", label: "Caption", type: "textarea", fullWidth: true },
      ]}
    />
  );
}

