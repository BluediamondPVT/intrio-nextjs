"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export function useIsClient(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

const resizeSubscribe = (callback: () => void) => {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
};

export function useIsDesktop(): boolean {
  return useSyncExternalStore(
    resizeSubscribe,
    () => window.innerWidth >= 768,
    () => true
  );
}
