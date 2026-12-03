import { ogSize, renderOg } from "@/lib/og";

export const alt = "Orixen Digital: website design, custom POS and management software";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    eyebrow: "Website design · Custom POS · Management software",
    title: "Websites and custom software, built for the way your business runs.",
  });
}
