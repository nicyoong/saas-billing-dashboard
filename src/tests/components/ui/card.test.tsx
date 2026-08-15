import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/Card";

describe("Card", () => {
  it("renders children", () => {
    render(
      <Card>
        <p>Card content</p>
      </Card>
    );
    expect(screen.getByText("Card content")).toBeInTheDocument();
  });

  it("applies border and surface background", () => {
    const { container } = render(<Card>Content</Card>);
    const card = container.querySelector("div");
    expect(card).toHaveClass("border");
    expect(card).toHaveClass("bg-surface");
  });

  it("applies hover state when hoverable", () => {
    const { container } = render(<Card hoverable>Hover</Card>);
    const card = container.querySelector("div");
    expect(card).toHaveClass("hover:border-border-muted");
    expect(card).toHaveClass("transition-all");
  });

  it("does not apply hover classes when hoverable is false", () => {
    const { container } = render(<Card hoverable={false}>No hover</Card>);
    const card = container.querySelector("div");
    expect(card).not.toHaveClass("hover:border-border-muted");
  });

  it("merges custom className", () => {
    const { container } = render(<Card className="custom-card">Content</Card>);
    expect(container.querySelector("div")).toHaveClass("custom-card");
  });
});

describe("CardHeader", () => {
  it("renders children", () => {
    render(
      <Card>
        <CardHeader>
          <span>Header</span>
        </CardHeader>
      </Card>
    );
    expect(screen.getByText("Header")).toBeInTheDocument();
  });

  it("applies padding and flex layout", () => {
    const { container } = render(
      <Card>
        <CardHeader>Content</CardHeader>
      </Card>
    );
    const header = container.querySelector("[class*='flex-col']");
    expect(header).toBeInTheDocument();
    expect(header).toHaveClass("pb-4");
  });
});

describe("CardTitle", () => {
  it("renders as h3 with font styles", () => {
    const { container } = render(
      <Card>
        <CardHeader>
          <CardTitle>MRR Overview</CardTitle>
        </CardHeader>
      </Card>
    );
    const title = container.querySelector("h3");
    expect(title).toBeInTheDocument();
    expect(title).toHaveClass("font-semibold");
    expect(title).toHaveClass("text-foreground");
    expect(title).toHaveTextContent("MRR Overview");
  });
});

describe("CardDescription", () => {
  it("renders as paragraph with gray text", () => {
    const { container } = render(
      <Card>
        <CardHeader>
          <CardTitle>Title</CardTitle>
          <CardDescription>Some description text</CardDescription>
        </CardHeader>
      </Card>
    );
    const desc = container.querySelector("p");
    expect(desc).toBeInTheDocument();
    expect(desc).toHaveClass("text-sm");
    expect(desc).toHaveClass("text-gray-400");
  });
});

describe("CardContent", () => {
  it("renders children without extra wrapper classes", () => {
    const { container } = render(
      <Card>
        <CardContent>
          <span>Data cell</span>
        </CardContent>
      </Card>
    );
    expect(screen.getByText("Data cell")).toBeInTheDocument();
  });

  it("has no top padding (pt-0)", () => {
    const { container } = render(
      <Card>
        <CardContent>Content</CardContent>
      </Card>
    );
    const content = container.querySelector("[class*='pt-0']");
    expect(content).toBeInTheDocument();
  });
});

describe("CardFooter", () => {
  it("renders children with bottom padding", () => {
    const { container } = render(
      <Card>
        <CardFooter>
          <button>Action</button>
        </CardFooter>
      </Card>
    );
    expect(screen.getByRole("button", { name: /action/i })).toBeInTheDocument();
    const footer = container.querySelector("[class*='pt-4']");
    expect(footer).toBeInTheDocument();
  });
});

describe("Card composition", () => {
  it("renders full card with all sections", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Invoice Details</CardTitle>
          <CardDescription>Customer billing information</CardDescription>
        </CardHeader>
        <CardContent>
          <p>$1,299.00</p>
        </CardContent>
        <CardFooter>
          <button>Download PDF</button>
        </CardFooter>
      </Card>
    );

    expect(screen.getByText("Invoice Details")).toBeInTheDocument();
    expect(screen.getByText("Customer billing information")).toBeInTheDocument();
    expect(screen.getByText("$1,299.00")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /download pdf/i })).toBeInTheDocument();
  });
});
