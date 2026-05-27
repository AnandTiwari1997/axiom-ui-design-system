import React from "react";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import { ProgressBar } from "./ProgressBar";

describe("ProgressBar Contractual Tests", () => {
  it("renders with base ax-progress-bar class", () => {
    const { container } = render(<ProgressBar label="Progress" />);
    expect(container.firstChild).toHaveClass("ax-progress-bar");
  });

  it("applies size- prefix to sizes", () => {
    const { container: sm } = render(<ProgressBar size="sm" label="L" />);
    const { container: lg } = render(<ProgressBar size="lg" label="L" />);

    expect(sm.firstChild).toHaveClass("ax-progress-bar--size-sm");
    expect(lg.firstChild).toHaveClass("ax-progress-bar--size-lg");
  });

  it("applies accent- prefix to accents", () => {
    const { container } = render(<ProgressBar accent="info" label="L" />);
    expect(container.firstChild).toHaveClass("ax-progress-bar--accent-info");
  });

  it("applies indeterminate state", () => {
    const { container } = render(<ProgressBar indeterminate label="L" />);
    expect(container.firstChild).toHaveClass("ax-progress-bar--indeterminate");
  });

  it("applies error state", () => {
    const { container } = render(<ProgressBar error="Failed" label="L" />);
    expect(container.firstChild).toHaveClass("ax-progress-bar--error");
  });
});
