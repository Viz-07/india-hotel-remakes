import { createFileRoute, notFound } from "@tanstack/react-router";
import { Detail } from "@/components/site/Detail";
import { ROOMS } from "@/lib/places";

export const Route = createFileRoute("/stay/$room")({
  loader: ({ params }) => {
    const i = ROOMS.findIndex((p) => p.slug === params.room);
    if (i < 0) throw notFound();
    return { i };
  },
  head: ({ loaderData }) => {
    const p = ROOMS[loaderData?.i ?? 0]!;
    return { meta: [{ title: `${p.name} | Ideal Beach Resort` }, { name: "description", content: `${p.line} ${p.facts.map((f) => f.join(": ")).join(". ")}.` }] };
  },
  component: Page,
});

function Page() {
  const { i } = Route.useLoaderData();
  const others = [...ROOMS.slice(i + 1), ...ROOMS.slice(0, i)].slice(0, 3);
  return <Detail key={i} place={ROOMS[i]!} others={others} next="Other ways to stay" room />;
}
