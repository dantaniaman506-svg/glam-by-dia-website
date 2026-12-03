import { playBridalChime } from "@/lib/bridal-chime";

export function openEmailDraft(url: string): void {
  if (typeof window === "undefined") {
    return;
  }

  playBridalChime();
  window.location.href = url;
}
