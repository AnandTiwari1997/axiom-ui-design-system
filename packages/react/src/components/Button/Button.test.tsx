import React from "react";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Button } from "./Button";

describe("Button Contractual Tests", () => {
  it("renders with base ax-btn class", () => {
    const { container } = render(<Button>Test</Button>);
    expect(container.firstChild).toHaveClass("ax-btn");
  });

  it("applies variant- prefix to variants", () => {
    const { container: defaultBtn } = render(<Button variant="default">Default</Button>);
    const { container: outlineBtn } = render(<Button variant="outline">Outline</Button>);
    const { container: ghostBtn } = render(<Button variant="ghost">Ghost</Button>);

    expect(defaultBtn.firstChild).toHaveClass("ax-btn--variant-default");
    expect(outlineBtn.firstChild).toHaveClass("ax-btn--variant-outline");
    expect(ghostBtn.firstChild).toHaveClass("ax-btn--variant-ghost");
  });

  it("applies size- prefix to sizes", () => {
    const { container: smBtn } = render(<Button size="sm">Small</Button>);
    const { container: mdBtn } = render(<Button size="md">Medium</Button>);
    const { container: lgBtn } = render(<Button size="lg">Large</Button>);

    expect(smBtn.firstChild).toHaveClass("ax-btn--size-sm");
    expect(mdBtn.firstChild).toHaveClass("ax-btn--size-md");
    expect(lgBtn.firstChild).toHaveClass("ax-btn--size-lg");
  });

  it("applies accent- prefix to accents", () => {
    const { container: primaryBtn } = render(<Button accent="primary">Primary</Button>);
    const { container: successBtn } = render(<Button accent="success">Success</Button>);
    const { container: dangerBtn } = render(<Button accent="danger">Danger</Button>);

    expect(primaryBtn.firstChild).toHaveClass("ax-btn--accent-primary");
    expect(successBtn.firstChild).toHaveClass("ax-btn--accent-success");
    expect(dangerBtn.firstChild).toHaveClass("ax-btn--accent-danger");
  });

  it("renders leading and trailing icons", () => {
    const leadingIcon = <span data-testid="leading">L</span>;
    const trailingIcon = <span data-testid="trailing">T</span>;
    const { getByTestId } = render(
      <Button leadingIcon={leadingIcon} trailingIcon={trailingIcon}>
        Icons
      </Button>,
    );

    expect(getByTestId("leading")).toBeInTheDocument();
    expect(getByTestId("trailing")).toBeInTheDocument();
  });

  it("shows loading state and disables button", () => {
    const { container, getByRole } = render(<Button loading>Loading</Button>);
    const button = getByRole("button");

    expect(container.firstChild).toHaveClass("ax-btn--loading");
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
  });
});
