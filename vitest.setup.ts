import "@testing-library/jest-dom/vitest";
import { vi, beforeAll, expect } from "vitest";

// Mock next/navigation for all test files
vi.mock("next/navigation", () => ({
  useRouter() {
    return {
      push: vi.fn(),
      replace: vi.fn(),
      prefetch: vi.fn(),
      back: vi.fn(),
    };
  },
  usePathname() {
    return "/";
  },
  useSearchParams() {
    return new URLSearchParams();
  },
}));

// Mock lucide-react icons to be simple divs to reduce test complexity
vi.mock("lucide-react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("lucide-react")>();
  return {
    ...actual,
    // Keep all icons as-is, they work fine in tests
  };
});

// Global beforeAll to set up DOM environment
beforeAll(() => {
  // Ensure DOM APIs are available
  expect(typeof document).toBe("object");
  expect(typeof window).toBe("object");
});
