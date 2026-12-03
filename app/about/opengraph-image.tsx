import { ogSize, renderOg } from "@/lib/og";

export const alt = "Orixen Digital: About us";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: "About us", title: "A software and web studio in Chennai, building websites, POS and management software." });
}
