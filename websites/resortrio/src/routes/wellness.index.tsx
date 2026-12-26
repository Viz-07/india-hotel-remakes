import { createFileRoute } from "@tanstack/react-router";
import { Listing } from "@/components/site/Listing";
import { WELLNESS } from "@/lib/places";

export const Route = createFileRoute("/wellness/")({
  head: () => ({ meta: [{ title: "Spa and pool | Resort Rio, Goa" }, { name: "description", content: "Rio Luxury Spa, eight treatment rooms open 8 am to 8 pm, and the pool at Resort Rio, North Goa." }] }),
  component: () => <Listing title="Do less, properly" intro="The spa opens at eight. The pool does not ask anything of you at all." places={WELLNESS} />,
});
