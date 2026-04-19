import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import Page from "../app/page";

test("Page", () => {
  render(<Page />);
  expect(screen.getByTestId("page").textContent).toBe("ArtTec Constructions");
});
