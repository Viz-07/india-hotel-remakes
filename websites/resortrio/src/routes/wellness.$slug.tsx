import { createFileRoute, notFound } from "@tanstack/react-router";
import { Detail } from "@/components/site/Detail";
import { DINING, WELLNESS } from "@/lib/places";

export const Route = createFileRoute("/wellness/$slug")({
  loader: ({ params }) => {
    const i = WELLNESS.findIndex((p) => p.slug === params.slug);
    if (i < 0) throw notFound();
    return { i };
  },
  head: ({ loaderData }) => {
    const p = WELLNESS[loaderData?.i ?? 0]!;
    return { meta: [{ title: `${p.name} | Resort Rio, Goa` }, { name: "description", content: `${p.line} ${p.facts.map((f) => f.join(": ")).join(". ")}.` }] };
  },
  component: Page,
});

function Page() {
  const { i } = Route.useLoaderData();
  const place = WELLNESS[i]!;
  const others = [...WELLNESS.filter((p) => p !== place), DINING[0]!, DINING[2]!];
  return <Detail key={place.slug} place={place} others={others} next="Afterwards" />;
}
