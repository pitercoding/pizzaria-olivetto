import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import NotFound, { metadata } from "./not-found";

// The header and footer are not part of what is being tested here
vi.mock("@/components/Header", () => ({ default: () => null }));
vi.mock("@/components/Footer", () => ({ default: () => null }));

describe("Not found page", () => {
  it("explains the error in Portuguese and links back to the site", () => {
    render(<NotFound />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Página não encontrada" })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Voltar ao início" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Reservar uma mesa" })).toHaveAttribute(
      "href",
      "/reservations"
    );
  });

  it("is kept out of search engines", () => {
    expect(metadata.robots).toEqual({ index: false });
  });
});
