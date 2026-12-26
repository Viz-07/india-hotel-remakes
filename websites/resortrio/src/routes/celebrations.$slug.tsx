import { createFileRoute, notFound } from "@tanstack/react-router";
import { Detail } from "@/components/site/Detail";
import { DINING, EVENTS, ROOMS } from "@/lib/places";

export const Route = createFileRoute("/celebrations/$slug")({
  loader: ({ params }) => {
    const i = EVENTS.findIndex((p) => p.slug === params.slug);
    if (i < 0) throw notFound();
    return { i };
  },
  head: ({ loaderData }) => {
    const p = EVENTS[loaderData?.i ?? 0]!;
    return { meta: [{ title: `${p.name} | Resort Rio, Goa` }, { name: "description", content: `${p.line} ${p.facts.map((f) => f.join(": ")).join(". ")}.` }] };
  },
  component: Page,
});

function Page() {
  const { i } = Route.useLoaderData();
  const place = EVENTS[i]!;
  const others = [...EVENTS.filter((p) => p !== place), ROOMS[10]!, DINING[0]!];
  return <Detail key={place.slug} place={place} others={others} next="For the guests who stay" />;
}
