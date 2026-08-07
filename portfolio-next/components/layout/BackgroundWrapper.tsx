"use client";
import dynamic from "next/dynamic";

const WeaveBackground = dynamic(
  () => import("@/components/three/WeaveBackground").then((m) => m.WeaveBackground),
  { ssr: false }
);

export function BackgroundWrapper() {
  return <WeaveBackground />;
}
