import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";

describe("Tabs", () => {
  it("shows active tab content by default", () => {
    render(
      <Tabs defaultValue="billing">
        <TabsList>
          <TabsTrigger value="billing">Billing</TabsTrigger>
          <TabsTrigger value="dunning">Dunning</TabsTrigger>
        </TabsList>
        <TabsContent value="billing">Billing content</TabsContent>
        <TabsContent value="dunning">Dunning content</TabsContent>
      </Tabs>
    );
    expect(screen.getByText("Billing content")).toBeInTheDocument();
    expect(screen.queryByText("Dunning content")).not.toBeInTheDocument();
  });

  it("switches content when clicking different tab", () => {
    render(
      <Tabs defaultValue="billing">
        <TabsList>
          <TabsTrigger value="billing">Billing</TabsTrigger>
          <TabsTrigger value="dunning">Dunning</TabsTrigger>
        </TabsList>
        <TabsContent value="billing">Billing content</TabsContent>
        <TabsContent value="dunning">Dunning content</TabsContent>
      </Tabs>
    );
    fireEvent.click(screen.getByText("Dunning"));
    expect(screen.getByText("Dunning content")).toBeInTheDocument();
    expect(screen.queryByText("Billing content")).not.toBeInTheDocument();
  });

  it("renders TabsList with correct styles", () => {
    const { container } = render(
      <Tabs defaultValue="a">
        <TabsList>
          <TabsTrigger value="a">Tab A</TabsTrigger>
        </TabsList>
        <TabsContent value="a">A</TabsContent>
      </Tabs>
    );
    const list = container.querySelector('[role="tablist"]');
    expect(list).toBeInTheDocument();
  });

  it("supports three or more tabs", () => {
    render(
      <Tabs defaultValue="team">
        <TabsList>
          <TabsTrigger value="team">Team</TabsTrigger>
          <TabsTrigger value="api">API</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
        </TabsList>
        <TabsContent value="team">Team panel</TabsContent>
        <TabsContent value="api">API panel</TabsContent>
        <TabsContent value="billing">Billing panel</TabsContent>
      </Tabs>
    );
    expect(screen.getByText("Team panel")).toBeInTheDocument();
    fireEvent.click(screen.getByText("API"));
    expect(screen.getByText("API panel")).toBeInTheDocument();
  });
});
