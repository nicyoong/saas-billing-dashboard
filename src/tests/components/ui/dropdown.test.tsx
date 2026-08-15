import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Dropdown } from "@/components/ui/Dropdown";

describe("Dropdown", () => {
  it("renders trigger element", () => {
    render(
      <Dropdown trigger={<button>Open Menu</button>}>
        <button>Item 1</button>
      </Dropdown>
    );
    expect(screen.getByRole("button", { name: /open menu/i })).toBeInTheDocument();
  });

  it("toggles dropdown on trigger click", () => {
    render(
      <Dropdown trigger={<button>Menu</button>}>
        <button>Settings</button>
        <button>Profile</button>
      </Dropdown>
    );
    expect(screen.queryByText("Settings")).not.toBeInTheDocument();
    fireEvent.click(screen.getByText("Menu"));
    expect(screen.getByText("Settings")).toBeInTheDocument();
  });

  it("closes when clicking outside", () => {
    render(
      <div>
        <Dropdown trigger={<button>Menu</button>}>
          <button>Settings</button>
        </Dropdown>
        <button>Outside</button>
      </div>
    );
    fireEvent.click(screen.getByText("Menu"));
    expect(screen.getByText("Settings")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Outside"));
    expect(screen.queryByText("Settings")).not.toBeInTheDocument();
  });

  it("aligns right when align prop is right", () => {
    const { container } = render(
      <Dropdown align="right" trigger={<button>Menu</button>}>
        <button>Item</button>
      </Dropdown>
    );
    fireEvent.click(screen.getByText("Menu"));
    const popup = container.querySelector('.absolute');
    expect(popup).toHaveClass("right-0");
  });
});
