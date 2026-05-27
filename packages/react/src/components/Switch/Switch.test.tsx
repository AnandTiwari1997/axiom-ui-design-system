import React from "react";
import { render, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Switch } from "./Switch";

describe("Switch Contractual Tests", () => {
  it("renders with base ax-switch class", () => {
    const { container } = render(<Switch />);
    expect(container.querySelector(".ax-switch")).toBeInTheDocument();
  });

  it("applies size- prefix to sizes", () => {
    const { container: sm } = render(<Switch size="sm" />);
    const { container: lg } = render(<Switch size="lg" />);

    expect(sm.querySelector(".ax-switch")).toHaveClass("ax-switch--size-sm");
    expect(lg.querySelector(".ax-switch")).toHaveClass("ax-switch--size-lg");
  });

  it("applies variant- prefix to variants", () => {
    const { container: def } = render(<Switch variant="default" />);
    const { container: out } = render(<Switch variant="outline" />);

    expect(def.querySelector(".ax-switch")).toHaveClass("ax-switch--variant-default");
    expect(out.querySelector(".ax-switch")).toHaveClass("ax-switch--variant-outline");
  });

  it("applies accent- prefix to accents", () => {
    const { container } = render(<Switch accent="warning" />);
    expect(container.querySelector(".ax-switch")).toHaveClass("ax-switch--accent-warning");
  });

  it("handles toggle interaction", () => {
    const onChange = jest.fn();
    const { getByRole } = render(<Switch onChange={onChange} />);
    const checkbox = getByRole("checkbox");

    fireEvent.click(checkbox);
    expect(onChange).toHaveBeenCalled();
  });
});
