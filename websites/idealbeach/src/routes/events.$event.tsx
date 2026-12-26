import { createFileRoute, notFound } from "@tanstack/react-router";
import { Detail } from "@/components/site/Detail";
import { EVENTS } from "@/lib/places";

export const Route = createFileRoute("/events/$event")({
  loader: ({ params }) => {
    const i = EVENTS.findIndex((p) => p.slug === params.event);
    if (i < 0) throw notFound();
    return { i };
  },
  head: ({ loaderData }) => {
    const p = EVENTS[loaderData?.i ?? 0]!;
    return { meta: [{ title: `${p.name} | Ideal Beach Resort` }, { name: "description", content: `${p.line} ${p.facts.map((f) => f.join(": ")).join(". ")}.` }] };
  },
  component: Page,
});

function Page() {
  const { i } = Route.useLoaderData();
  const others = [...EVENTS.slice(i + 1), ...EVENTS.slice(0, i)].slice(0, 3);
  return <Detail key={i} place={EVENTS[i]!} others={others} next="More to gather for" />;
}
