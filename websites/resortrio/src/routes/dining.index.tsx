import { createFileRoute } from "@tanstack/react-router";
import { Listing } from "@/components/site/Listing";
import { DINING } from "@/lib/places";

export const Route = createFileRoute("/dining/")({
  head: () => ({ meta: [{ title: "Dining | Resort Rio, Goa" }, { name: "description", content: "Aur Jalsa, Rio Beach Shack, Cafe Rio Bar and Pickled Mango: four places to eat at Resort Rio in Arpora, North Goa." }] }),
  component: () => <Listing title="Four tables, four tempers" intro="A painted hall for thalis, a thatched bar for sunset, a cafe that never quite closes and a buffet for the hungry." places={DINING} />,
});
