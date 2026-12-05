import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Header from "./Header";

describe("Header", () => {
  it("links to the reservations page in the main navigation", () => {
    render(<Header />);

    const nav = screen.getByRole("navigation", { name: "Menu principal" });
    expect(within(nav).getByRole("link", { name: "Reservas" })).toHaveAttribute(
      "href",
      "/reservations"
    );
  });

  it("opens the mobile menu with the reservations link and closes it after a click", async () => {
    const user = userEvent.setup();
    render(<Header />);

    const toggle = screen.getByRole("button", { name: "Abrir menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    await user.click(toggle);
    const mobileNav = screen.getByRole("navigation", { name: "Menu principal (celular)" });
    await user.click(within(mobileNav).getByRole("link", { name: "Reservas" }));

    expect(screen.queryByRole("navigation", { name: "Menu principal (celular)" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Abrir menu" })).toHaveAttribute(
      "aria-expanded",
      "false"
    );
  });
});
