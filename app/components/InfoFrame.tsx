"use client";
import { SiteFrame } from "./SiteFrame";
export function InfoFrame({ children }: { children: React.ReactNode }) {
  return <SiteFrame>{() => children}</SiteFrame>;
}
