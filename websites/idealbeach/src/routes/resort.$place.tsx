import { createFileRoute, notFound } from "@tanstack/react-router";
import { Detail } from "@/components/site/Detail";
import { RESORT } from "@/lib/places";

export const Route = createFileRoute("/resort/$place")({
  loader: ({ params }) => {
    const i = RESORT.findIndex((p) => p.slug === params.place);
    if (i < 0) throw notFound();
    return { i };
  },
  head: ({ loaderData }) => {
    const p = RESORT[loaderData?.i ?? 0]!;
    return { meta: [{ title: `${p.name} | Ideal Beach Resort` }, { name: "description", content: `${p.line} ${p.facts.map((f) => f.join(": ")).join(". ")}.` }] };
  },
  component: Page,
});

function Page() {
  const { i } = Route.useLoaderData();
  const others = [...RESORT.slice(i + 1), ...RESORT.slice(0, i)].slice(0, 3);
  return <Detail key={i} place={RESORT[i]!} others={others} next="While you are here" />;
}
