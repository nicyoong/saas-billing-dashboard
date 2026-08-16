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
    expect(screen.getByText(/acmecorp\.com/i)).toBeInTheDocument();
  });

  it("shows user role badge", () => {
    render(<ProfilePage />);
    expect(screen.getByText("Finance Admin")).toBeInTheDocument();
  });

  it("renders account information section", () => {
    render(<ProfilePage />);
    expect(screen.getByText("Account Information")).toBeInTheDocument();
  });

  it("shows edit profile button", () => {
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

  it("shows subscription section", () => {
    render(<ProfilePage />);
    expect(screen.getByText(/subscription/i)).toBeInTheDocument();
  });

  it("shows plan details", () => {
    render(<ProfilePage />);
    expect(screen.getByText(/Enterprise/i)).toBeInTheDocument();
  });

  it("shows MRR amount", () => {
    render(<ProfilePage />);
    expect(screen.getByText("$1,999")).toBeInTheDocument();
  });

  it("has logout button", () => {
    render(<ProfilePage />);
    expect(screen.getByText(/log out/i)).toBeInTheDocument();
  });

  it("shows user initials", () => {
    render(<ProfilePage />);
    expect(screen.getByText("AC")).toBeInTheDocument();
  });
});
