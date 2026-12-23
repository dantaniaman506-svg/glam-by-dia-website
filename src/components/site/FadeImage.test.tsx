import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { FadeImage } from "./FadeImage";

describe("FadeImage", () => {
  it("retries a failed image once, then shows the local placeholder", async () => {
    const onError = vi.fn();
    render(
      <FadeImage src="/images/portfolio/example.webp" alt="Portfolio portrait" onError={onError} />,
    );

    const image = screen.getByRole("img", { name: "Portfolio portrait" });
    expect(image).toHaveAttribute("src", "/images/portfolio/example.webp");

    fireEvent.error(image);
    expect(image).toHaveAttribute("src", "/images/portfolio/example.webp?image_retry=1");
    expect(image).not.toHaveClass("image-fade-loaded");

    fireEvent.error(image);
    expect(image).toHaveAttribute("src", "/images/white-image-placeholder.svg");
    expect(onError).toHaveBeenCalledTimes(2);

    fireEvent.load(image);
    await waitFor(() => expect(image).toHaveAttribute("data-image-loaded", "true"));
  });
});
