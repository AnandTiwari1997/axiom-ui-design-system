import React from "react";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Avatar } from "./Avatar";

describe("Avatar Contractual Tests", () => {
  it("renders with base ax-avatar class", () => {
    const { container } = render(<Avatar />);
    expect(container.firstChild).toHaveClass("ax-avatar");
  });

  it("applies size- prefix to sizes", () => {
    const { container: sm } = render(<Avatar size="sm" />);
    const { container: lg } = render(<Avatar size="lg" />);

    expect(sm.firstChild).toHaveClass("ax-avatar--size-sm");
    expect(lg.firstChild).toHaveClass("ax-avatar--size-lg");
  });

  it("applies variant- prefix to variants", () => {
    const { container: def } = render(<Avatar variant="default" />);
    const { container: out } = render(<Avatar variant="outline" />);

    expect(def.firstChild).toHaveClass("ax-avatar--variant-default");
    expect(out.firstChild).toHaveClass("ax-avatar--variant-outline");
  });

  it("applies accent- prefix to accents", () => {
    const { container } = render(<Avatar accent="info" />);
    expect(container.firstChild).toHaveClass("ax-avatar--accent-info");
  });

  it("applies status classes", () => {
    const { container } = render(<Avatar status="online" />);
    expect(container.firstChild).toHaveClass("ax-avatar--status-online");
  });

  it("renders initials when no src is provided", () => {
    const { getByText } = render(<Avatar name="John Doe" />);
    expect(getByText("JD")).toBeInTheDocument();
  });
});
