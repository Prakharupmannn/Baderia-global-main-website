import { readStore } from "@/lib/admin/store";
import CollectionModuleClient from "@/components/admin/CollectionModuleClient";

export const dynamic = "force-dynamic";

export default function AdminEventsPage() {
  const store = readStore();
  const events = store.events || [];
  const categories = Array.from(
    new Set(
      [
        ...events.map((e) => e.category).filter(Boolean),
        "Workshop",
        "Seminar",
        "Cultural Landmark",
        "Annual Fest",
        "Technical Fest",
        "Sports",
        "Social Outreach",
      ]
    )
  );

  return (
    <CollectionModuleClient
      collection="events"
      title="Events, Cultural & Technical Activities"
      subtitle="Manage Grand Global Garba, Umang Fest, Technova Hackathon, Sports Meet, Workshops, and Seminars."
      initialItems={events}
      addButtonLabel="Add Event"
      searchKeys={["title", "subtitle", "category", "date", "footfall"]}
      filters={[{ key: "category", label: "Category", options: categories }]}
      columns={[
        { key: "title", label: "Event Title", subKey: "subtitle" },
        { key: "category", label: "Category", type: "badge", tone: "blue" },
        { key: "date", label: "Schedule" },
        { key: "footfall", label: "Participation" },
        { key: "featured", label: "Featured", type: "boolean" },
      ]}
      formFields={[
        { name: "title", label: "Event Title", required: true, fullWidth: true },
        { name: "subtitle", label: "Subtitle / Tagline", fullWidth: true },
        {
          name: "category",
          label: "Event Category",
          type: "select",
          required: true,
          options: categories,
        },
        { name: "date", label: "Date / Season", placeholder: "e.g. Spring Semester (February / March)" },
        { name: "footfall", label: "Expected Footfall", placeholder: "e.g. 2,500+ Innovators" },
        { name: "image", label: "Banner Image Path", placeholder: "/images/garbaevent.png" },
        {
          name: "featured",
          label: "Featured Event",
          type: "checkbox",
          checkboxLabel: "Feature on homepage & highlights",
        },
        { name: "description", label: "Event Description", type: "textarea", fullWidth: true },
        {
          name: "highlights",
          label: "Event Highlights (one per line)",
          type: "tags",
          fullWidth: true,
        },
      ]}
    />
  );
}

