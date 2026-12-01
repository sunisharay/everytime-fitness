import type { ReactNode } from "react";

// The intro is mounted once from the root layout to avoid duplicate overlays.
export default function Template({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
