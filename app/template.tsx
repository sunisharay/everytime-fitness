import type { ReactNode } from "react";
import LoadingIntro from "./loading-intro";

export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <LoadingIntro />
    </>
  );
}
