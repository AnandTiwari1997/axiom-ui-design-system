import React from "react";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Input } from "./Input";

describe("Input Contractual Tests", () => {
  it("renders with base ax-input class", () => {
    const { container } = render(<Input label="Name" />);
    expect(container.firstChild).toHaveClass("ax-input");
  });

  it("applies size- prefix to sizes", () => {
    const { container: sm } = render(<Input size="sm" label="L" />);
    const { container: lg } = render(<Input size="lg" label="L" />);

    expect(sm.firstChild).toHaveClass("ax-input--size-sm");
    expect(lg.firstChild).toHaveClass("ax-input--size-lg");
  });

  it("applies variant- prefix to variants", () => {
    const { container: out } = render(<Input variant="outline" label="L" />);
    const { container: gho } = render(<Input variant="ghost" label="L" />);

    expect(out.firstChild).toHaveClass("ax-input--variant-outline");
    expect(gho.firstChild).toHaveClass("ax-input--variant-ghost");
  });

  it("applies accent- prefix to accents", () => {
    const { container } = render(<Input accent="warning" label="L" />);
    expect(container.firstChild).toHaveClass("ax-input--accent-warning");
  });

  it("applies error state", () => {
    const { container, getByText } = render(<Input error="Invalid" label="L" />);
    expect(container.firstChild).toHaveClass("ax-input--error");
    expect(getByText("Invalid")).toBeInTheDocument();
  });

  it("renders leading and trailing icons", () => {
    const { getByText } = render(<Input leadingIcon={<span>L</span>} trailingIcon={<span>T</span>} label="Icons" />);
    expect(getByText("L")).toBeInTheDocument();
    expect(getByText("T")).toBeInTheDocument();
  });
});
