import React from "react";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Slider } from "./Slider";

describe("Slider Contractual Tests", () => {
  it("renders with base ax-slider class", () => {
    const { container } = render(<Slider label="Volume" />);
    expect(container.firstChild).toHaveClass("ax-slider");
  });

  it("applies variant- prefix to variants", () => {
    const { container: def } = render(<Slider variant="default" label="V" />);
    const { container: out } = render(<Slider variant="outline" label="V" />);

    expect(def.firstChild).toHaveClass("ax-slider--variant-default");
    expect(out.firstChild).toHaveClass("ax-slider--variant-outline");
  });

  it("applies size- prefix to sizes", () => {
    const { container: sm } = render(<Slider size="sm" label="V" />);
    const { container: lg } = render(<Slider size="lg" label="V" />);

    expect(sm.firstChild).toHaveClass("ax-slider--size-sm");
    expect(lg.firstChild).toHaveClass("ax-slider--size-lg");
  });

  it("applies accent- prefix to accents", () => {
    const { container } = render(<Slider accent="success" label="V" />);
    expect(container.firstChild).toHaveClass("ax-slider--accent-success");
  });

  it("applies error state", () => {
    const { container } = render(<Slider error="Invalid value" label="V" />);
    expect(container.firstChild).toHaveClass("ax-slider--error");
  });

  it("disables the input when disabled prop is true", () => {
    const { getByRole } = render(<Slider disabled label="V" />);
    expect(getByRole("slider")).toBeDisabled();
  });
});
