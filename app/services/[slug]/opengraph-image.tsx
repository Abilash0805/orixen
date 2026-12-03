import { ogSize, renderOg } from "@/lib/og";
import { SERVICES, getService } from "@/lib/services";

export const alt = "Orixen Digital service";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  return renderOg({
    eyebrow: service?.name ?? "Orixen Digital",
    title: service?.h1 ?? "Website design and custom software",
  });
}
