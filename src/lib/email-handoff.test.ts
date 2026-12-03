import { describe, expect, it, vi } from "vitest";
import { openEmailDraft } from "./email-handoff";

describe("email handoff", () => {
  it("opens the email draft immediately during the click action", () => {
    const location = { href: "" };
    const setTimeout = vi.fn();
    vi.stubGlobal("window", { location, setTimeout });

    try {
      openEmailDraft("mailto:glambydia.hmua@gmail.com?subject=Contact");

      expect(location.href).toBe("mailto:glambydia.hmua@gmail.com?subject=Contact");
      expect(setTimeout).not.toHaveBeenCalled();
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
