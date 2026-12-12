"use client";

import { useSyncExternalStore } from "react";

type DocumentTheme = "light" | "dark";

function getTheme(): DocumentTheme {
  return document.documentElement.classList.contains("light") ? "light" : "dark";
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

export function useDocumentTheme(): DocumentTheme {
  return useSyncExternalStore(subscribe, getTheme, () => "dark");
}
