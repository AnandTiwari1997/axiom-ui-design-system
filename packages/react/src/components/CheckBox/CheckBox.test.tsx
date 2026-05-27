import React from "react";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import { CheckBox } from "./CheckBox";

describe("CheckBox Contractual Tests", () => {
  it("renders with base ax-checkbox class", () => {
    const { container } = render(<CheckBox label="Accept" />);
    expect(container.querySelector(".ax-checkbox")).toBeInTheDocument();
  });

  it("applies size- prefix to sizes", () => {
    const { container: sm } = render(<CheckBox size="sm" label="L" />);
    const { container: lg } = render(<CheckBox size="lg" label="L" />);

    expect(sm.querySelector(".ax-checkbox")).toHaveClass("ax-checkbox--size-sm");
    expect(lg.querySelector(".ax-checkbox")).toHaveClass("ax-checkbox--size-lg");
  });

  it("applies accent- prefix to accents", () => {
    const { container } = render(<CheckBox accent="success" label="L" />);
    expect(container.querySelector(".ax-checkbox")).toHaveClass("ax-checkbox--accent-success");
  });

  it("applies error state", () => {
    const { container } = render(<CheckBox error="Required" label="L" />);
    expect(container.querySelector(".ax-checkbox")).toHaveClass("ax-checkbox--error");
  });

  it("handles checked state", () => {
    const { getByRole } = render(<CheckBox checked label="L" readOnly />);
    expect(getByRole("checkbox")).toBeChecked();
  });
});
