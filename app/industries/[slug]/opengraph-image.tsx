import { ogSize, renderOg } from "@/lib/og";
import { INDUSTRY_PAGES, getIndustry } from "@/lib/industries";

export const alt = "Orixen Digital industry software";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return INDUSTRY_PAGES.map((i) => ({ slug: i.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  return renderOg({
    eyebrow: industry?.name ?? "Orixen Digital",
    title: industry?.h1 ?? "Custom software for your business",
  });
}
