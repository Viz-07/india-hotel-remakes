import { createFileRoute, notFound } from "@tanstack/react-router";
import { Detail } from "@/components/site/Detail";
import { DINING } from "@/lib/places";

export const Route = createFileRoute("/dining/$slug")({
  loader: ({ params }) => {
    const i = DINING.findIndex((p) => p.slug === params.slug);
    if (i < 0) throw notFound();
    return { i };
  },
  head: ({ loaderData }) => {
    const p = DINING[loaderData?.i ?? 0]!;
    return { meta: [{ title: `${p.name} | Resort Rio, Goa` }, { name: "description", content: `${p.line} ${p.facts.map((f) => f.join(": ")).join(". ")}.` }] };
  },
  component: Page,
});

function Page() {
  const { i } = Route.useLoaderData();
  const place = DINING[i]!;
  const others = [...DINING.slice(i + 1), ...DINING.slice(0, i)].filter((p, n, a) => p.img !== place.img && a.findIndex((q) => q.img === p.img) === n).slice(0, 3);
  return <Detail key={place.slug} place={place} others={others} next="Still hungry?" />;
}
