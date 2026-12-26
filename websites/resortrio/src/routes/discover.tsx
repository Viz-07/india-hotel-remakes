import { createFileRoute } from "@tanstack/react-router";
import { Listing } from "@/components/site/Listing";
import { DINING, EVENTS, ROOMS, WELLNESS } from "@/lib/places";

export const Route = createFileRoute("/discover")({
  head: () => ({ meta: [{ title: "Everything at Resort Rio | Resort Rio, Goa" }, { name: "description", content: "Every room, restaurant, spa and venue at Resort Rio, Goa, on one page." }] }),
  component: () => <Listing title="Everything, on one page" intro="Sixteen arches. Behind each one is a page with photographs and the details." places={[...DINING, ...WELLNESS, ...EVENTS, ...ROOMS.filter((r, i, a) => a.findIndex((q) => q.img === r.img) === i).slice(0, 8)]} />,
});
