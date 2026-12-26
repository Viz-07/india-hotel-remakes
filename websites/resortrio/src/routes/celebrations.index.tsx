import { createFileRoute } from "@tanstack/react-router";
import { Listing } from "@/components/site/Listing";
import { EVENTS } from "@/lib/places";

export const Route = createFileRoute("/celebrations/")({
  head: () => ({ meta: [{ title: "Weddings and events | Resort Rio, Goa" }, { name: "description", content: "Weddings, conferences and exhibitions at Resort Rio, Goa, with 42,000 sq ft at Rio World and 460+ rooms and villas." }] }),
  component: () => <Listing title="Bring everyone" intro="Two sides of the same resort: one for weddings, one for very large conferences." places={EVENTS} />,
});
