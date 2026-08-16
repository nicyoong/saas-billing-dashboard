import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ProfilePage from "@/app/profile/page";

describe("ProfilePage", () => {
  it("renders page with user name", () => {
    render(<ProfilePage />);
    expect(screen.getByText("Acme Corporation")).toBeInTheDocument();
  });

  it("shows user email", () => {
    render(<ProfilePage />);
    expect(screen.getByText("ceo@acmecorp.com")).toBeInTheDocument();
  });

  it("shows user role badge", () => {
    render(<ProfilePage />);
    expect(screen.getByText("Finance Admin")).toBeInTheDocument();
  });

  it("renders account information section", () => {
    render(<ProfilePage />);
    expect(screen.getByText("Account Information")).toBeInTheDocument();
  });

  it("shows full name field", () => {
    render(<ProfilePage />);
    // Use getByLabelText with the label text
    expect(screen.getByLabelText("Full Name")).toBeInTheDocument();
  });

  it("shows email field", () => {
    render(<ProfilePage />);
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
  });

  it("shows role field", () => {
    render(<ProfilePage />);
    expect(screen.getByLabelText("Role")).toBeInTheDocument();
  });

  it("shows department field", () => {
    render(<ProfilePage />);
    expect(screen.getByLabelText("Department")).toBeInTheDocument();
  });

  it("shows country field", () => {
    render(<ProfilePage />);
    expect(screen.getByLabelText("Country")).toBeInTheDocument();
  });

  it("shows last login field", () => {
    render(<ProfilePage />);
    expect(screen.getByLabelText("Last Login")).toBeInTheDocument();
  });

  it("has edit profile button", () => {
    render(<ProfilePage />);
    expect(screen.getByText("Edit Profile")).toBeInTheDocument();
  });

  it("renders activity section", () => {
    render(<ProfilePage />);
    expect(screen.getByText("Recent Activity")).toBeInTheDocument();
  });

  it("shows activity items", () => {
    render(<ProfilePage />);
    expect(screen.getByText("Logged in")).toBeInTheDocument();
    expect(screen.getByText("Created invoice INV-2026-0008")).toBeInTheDocument();
  });

  it("renders subscription summary", () => {
    render(<ProfilePage />);
    expect(screen.getByText("Subscription Summary")).toBeInTheDocument();
  });

  it("shows subscription details", () => {
    render(<ProfilePage />);
    expect(screen.getByText("Enterprise")).toBeInTheDocument();
    expect(screen.getByText("$1,999.00")).toBeInTheDocument();
  });

  it("renders billing history section", () => {
    render(<ProfilePage />);
    expect(screen.getByText("Billing History")).toBeInTheDocument();
  });

  it("has logout button", () => {
    render(<ProfilePage />);
    expect(screen.getByText("Log Out")).toBeInTheDocument();
  });

  it("shows user initials", () => {
    render(<ProfilePage />);
    expect(screen.getByText("AC")).toBeInTheDocument();
  });
});
