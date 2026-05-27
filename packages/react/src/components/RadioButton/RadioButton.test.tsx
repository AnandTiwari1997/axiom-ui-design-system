import React from "react";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import { RadioButton } from "./RadioButton";

describe("RadioButton Contractual Tests", () => {
  it("renders with base ax-radio class", () => {
    const { container } = render(<RadioButton label="Option" />);
    expect(container.querySelector(".ax-radio")).toBeInTheDocument();
  });

  it("applies size- prefix to sizes", () => {
    const { container: sm } = render(<RadioButton size="sm" label="L" />);
    const { container: lg } = render(<RadioButton size="lg" label="L" />);

    expect(sm.querySelector(".ax-radio")).toHaveClass("ax-radio--size-sm");
    expect(lg.querySelector(".ax-radio")).toHaveClass("ax-radio--size-lg");
  });

  it("applies accent- prefix to accents", () => {
    const { container } = render(<RadioButton accent="danger" label="L" />);
    expect(container.querySelector(".ax-radio")).toHaveClass("ax-radio--accent-danger");
  });

  it("applies error state", () => {
    const { container } = render(<RadioButton error="Required" label="L" />);
    expect(container.querySelector(".ax-radio")).toHaveClass("ax-radio--error");
  });

  it("handles checked state", () => {
    const { getByRole } = render(<RadioButton checked label="L" readOnly />);
    expect(getByRole("radio")).toBeChecked();
  });
});
