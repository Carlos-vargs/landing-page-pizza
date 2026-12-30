import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import App from "./App";

test("renders the landing page", () => {
  render(<App />);
  expect(screen.getAllByRole("heading").length).toBeGreaterThan(0);
});
