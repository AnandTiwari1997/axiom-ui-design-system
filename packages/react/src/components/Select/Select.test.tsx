import React from "react";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Select } from "./Select";

const options = [
  { label: "Option 1", value: "1" },
  { label: "Option 2", value: "2" },
];

describe("Select Contractual Tests", () => {
  it("renders with base ax-select class", () => {
    const { container } = render(<Select options={options} label="Select" />);
    expect(container.firstChild).toHaveClass("ax-select");
  });

  it("applies size- prefix to sizes", () => {
    const { container: sm } = render(<Select options={options} size="sm" label="L" />);
    const { container: lg } = render(<Select options={options} size="lg" label="L" />);

    expect(sm.firstChild).toHaveClass("ax-select--size-sm");
    expect(lg.firstChild).toHaveClass("ax-select--size-lg");
  });

  it("applies variant- prefix to variants", () => {
    const { container: out } = render(<Select options={options} variant="outline" label="L" />);
    expect(out.firstChild).toHaveClass("ax-select--variant-outline");
  });

  it("applies accent- prefix to accents", () => {
    const { container } = render(<Select options={options} accent="success" label="L" />);
    expect(container.firstChild).toHaveClass("ax-select--accent-success");
  });

  it("applies error state", () => {
    const { container } = render(<Select options={options} error="Error" label="L" />);
    expect(container.firstChild).toHaveClass("ax-select--error");
  });
});
