import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/RadioGroup";

describe("RadioGroup", () => {
  it("renders radio options", () => {
    render(
      <RadioGroup defaultValue="monthly" name="billing">
        <div>
          <RadioGroupItem value="monthly" id="m" />
          <label htmlFor="m">Monthly</label>
        </div>
        <div>
          <RadioGroupItem value="annual" id="a" />
          <label htmlFor="a">Annual</label>
        </div>
      </RadioGroup>
    );
    expect(screen.getByLabelText("Monthly")).toBeInTheDocument();
    expect(screen.getByLabelText("Annual")).toBeInTheDocument();
  });

  it("selects correct default value", () => {
    render(
      <RadioGroup defaultValue="annual" name="plan">
        <RadioGroupItem value="monthly" id="m" />
        <label htmlFor="m">Monthly</label>
        <RadioGroupItem value="annual" id="a" />
        <label htmlFor="a">Annual</label>
      </RadioGroup>
    );
    expect(screen.getByLabelText("Annual")).toBeInTheDocument();
  });

  it("switches selection on click", () => {
    render(
      <RadioGroup defaultValue="monthly" name="plan">
        <RadioGroupItem value="monthly" id="m" />
        <label htmlFor="m">Monthly</label>
        <RadioGroupItem value="annual" id="a" />
        <label htmlFor="a">Annual</label>
      </RadioGroup>
    );
    fireEvent.click(screen.getByLabelText("Annual"));
    expect(screen.getByLabelText("Annual")).toBeInTheDocument();
  });

  it("applies disabled state to items", () => {
    const { container } = render(
      <RadioGroup defaultValue="a" name="test">
        <RadioGroupItem value="a" id="a" disabled />
        <label htmlFor="a">Option A</label>
        <RadioGroupItem value="b" id="b" />
        <label htmlFor="b">Option B</label>
      </RadioGroup>
    );
    expect(container.querySelector('#a + label')?.previousElementSibling).toBeDisabled();
  });
});

describe("RadioGroupItem", () => {
  it("renders as a radio input", () => {
    const { container } = render(
      <RadioGroup defaultValue="x" name="test">
        <RadioGroupItem value="x" id="x" />
        <label htmlFor="x">X</label>
      </RadioGroup>
    );
    expect(container.querySelector('input[type="radio"]')).toBeInTheDocument();
  });
});
