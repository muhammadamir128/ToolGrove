import { ImageResponse } from "next/og";
import { logoTileSvg } from "@/lib/logo";

// Image metadata
export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

// Image generation
export default function Icon() {
  const src = `data:image/svg+xml;base64,${Buffer.from(logoTileSvg(size.width)).toString("base64")}`;
  return new ImageResponse(<img src={src} width={size.width} height={size.height} alt="" />, { ...size });
}
