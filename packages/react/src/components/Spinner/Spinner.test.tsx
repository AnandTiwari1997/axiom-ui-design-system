import React from "react";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Spinner } from "./Spinner";

describe("Spinner Contractual Tests", () => {
  it("renders with base ax-spinner class", () => {
    const { container } = render(<Spinner />);
    expect(container.firstChild).toHaveClass("ax-spinner");
  });

  it("applies size- prefix to sizes", () => {
    const { container: sm } = render(<Spinner size="sm" />);
    const { container: md } = render(<Spinner size="md" />);
    const { container: lg } = render(<Spinner size="lg" />);

    expect(sm.firstChild).toHaveClass("ax-spinner--size-sm");
    expect(md.firstChild).toHaveClass("ax-spinner--size-md");
    expect(lg.firstChild).toHaveClass("ax-spinner--size-lg");
  });

  it("applies accent- prefix to accents", () => {
    const { container } = render(<Spinner accent="success" />);
    expect(container.firstChild).toHaveClass("ax-spinner--accent-success");
  });

  it("applies state classes", () => {
    const { container: indeterminate } = render(<Spinner state="indeterminate" />);
    const { container: success } = render(<Spinner state="success" />);
    const { container: error } = render(<Spinner state="error" />);

    expect(indeterminate.firstChild).toHaveClass("ax-spinner--indeterminate");
    expect(success.firstChild).toHaveClass("ax-spinner--success");
    expect(error.firstChild).toHaveClass("ax-spinner--error");
  });

  it("renders labels and hints", () => {
    const { getByText } = render(<Spinner label="Loading..." hint="Please wait" />);
    expect(getByText("Loading...")).toBeInTheDocument();
    expect(getByText("Please wait")).toBeInTheDocument();
  });
});
