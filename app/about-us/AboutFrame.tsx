"use client";
import { SiteFrame } from "../components/SiteFrame";
import { Partners } from "../components/Partners";
export function AboutFrame({ children }: { children: React.ReactNode }) {
  return (
    <SiteFrame>
      {({ select }) => (
        <>
          {children}
          <Partners select={select} />
        </>
      )}
    </SiteFrame>
  );
}
