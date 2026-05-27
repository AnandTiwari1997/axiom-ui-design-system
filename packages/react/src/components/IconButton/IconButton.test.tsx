import React from "react";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import { IconButton } from "./IconButton";

describe("IconButton Contractual Tests", () => {
  it("renders with base ax-icon-btn class", () => {
    const { container } = render(
      <IconButton aria-label="Action">
        <span>i</span>
      </IconButton>,
    );
    expect(container.firstChild).toHaveClass("ax-icon-btn");
  });

  it("applies size- prefix to sizes", () => {
    const { container: sm } = render(
      <IconButton size="sm" aria-label="S">
        <span>i</span>
      </IconButton>,
    );
    const { container: lg } = render(
      <IconButton size="lg" aria-label="L">
        <span>i</span>
      </IconButton>,
    );

    expect(sm.firstChild).toHaveClass("ax-icon-btn--size-sm");
    expect(lg.firstChild).toHaveClass("ax-icon-btn--size-lg");
  });

  it("applies variant- prefix to variants", () => {
    const { container: out } = render(
      <IconButton variant="outline" aria-label="O">
        <span>i</span>
      </IconButton>,
    );
    const { container: gho } = render(
      <IconButton variant="ghost" aria-label="G">
        <span>i</span>
      </IconButton>,
    );

    expect(out.firstChild).toHaveClass("ax-icon-btn--variant-outline");
    expect(gho.firstChild).toHaveClass("ax-icon-btn--variant-ghost");
  });

  it("applies accent- prefix to accents", () => {
    const { container } = render(
      <IconButton accent="info" aria-label="I">
        <span>i</span>
      </IconButton>,
    );
    expect(container.firstChild).toHaveClass("ax-icon-btn--accent-info");
  });
});
