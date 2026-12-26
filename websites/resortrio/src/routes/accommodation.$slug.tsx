import { createFileRoute, notFound } from "@tanstack/react-router";
import { Detail } from "@/components/site/Detail";
import { ROOMS } from "@/lib/places";

export const Route = createFileRoute("/accommodation/$slug")({
  loader: ({ params }) => {
    const i = ROOMS.findIndex((p) => p.slug === params.slug);
    if (i < 0) throw notFound();
    return { i };
  },
  head: ({ loaderData }) => {
    const p = ROOMS[loaderData?.i ?? 0]!;
    return { meta: [{ title: `${p.name} | Resort Rio, Goa` }, { name: "description", content: `${p.line} ${p.facts.map((f) => f.join(": ")).join(". ")}.` }] };
  },
  component: Page,
});

function Page() {
  const { i } = Route.useLoaderData();
  const place = ROOMS[i]!;
  const others = [...ROOMS.slice(i + 1), ...ROOMS.slice(0, i)].filter((p, n, a) => p.img !== place.img && a.findIndex((q) => q.img === p.img) === n).slice(0, 3);
  return <Detail key={place.slug} place={place} others={others} next="Try another door" kind={place.wing} room />;
}
