import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import GalleryView from "./GalleryView";

// The header and footer are not part of what is being tested here
vi.mock("@/components/Header", () => ({ default: () => null }));
vi.mock("@/components/Footer", () => ({ default: () => null }));

const openPhoto = async (user, name) => {
  await user.click(screen.getByRole("button", { name: `Ampliar foto: ${name}` }));
  return screen.getByRole("dialog");
};

describe("Gallery lightbox", () => {
  it("renders the 10 thumbnails as buttons and no dialog at first", () => {
    render(<GalleryView />);
    expect(screen.getAllByRole("button", { name: /Ampliar foto/ })).toHaveLength(10);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens the dialog with the photo position and moves focus to the close button", async () => {
    const user = userEvent.setup();
    render(<GalleryView />);

    const dialog = await openPhoto(user, "Mesa 1");

    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAccessibleName("Mesa 1, foto 3 de 10");
    expect(screen.getByRole("button", { name: "Fechar galeria ampliada" })).toHaveFocus();
  });

  it("navigates with the arrow keys and wraps around", async () => {
    const user = userEvent.setup();
    render(<GalleryView />);

    await openPhoto(user, "Ambiente interno 1");

    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("dialog")).toHaveAccessibleName(/foto 10 de 10/);

    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("dialog")).toHaveAccessibleName(/foto 1 de 10/);
  });

  it("navigates with the previous and next buttons", async () => {
    const user = userEvent.setup();
    render(<GalleryView />);

    await openPhoto(user, "Mesa 1");

    await user.click(screen.getByRole("button", { name: "Próxima foto" }));
    expect(screen.getByRole("dialog")).toHaveAccessibleName(/foto 4 de 10/);

    await user.click(screen.getByRole("button", { name: "Foto anterior" }));
    expect(screen.getByRole("dialog")).toHaveAccessibleName(/foto 3 de 10/);
  });

  it("closes with Escape and returns focus to the thumbnail that opened it", async () => {
    const user = userEvent.setup();
    render(<GalleryView />);

    await openPhoto(user, "Forno");
    await user.keyboard("{Escape}");

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Ampliar foto: Forno" })).toHaveFocus();
  });

  it("keeps keyboard focus inside the dialog", async () => {
    const user = userEvent.setup();
    render(<GalleryView />);

    await openPhoto(user, "Mesa 1");
    const close = screen.getByRole("button", { name: "Fechar galeria ampliada" });
    const next = screen.getByRole("button", { name: "Próxima foto" });

    // close -> previous -> next -> back to close
    await user.tab();
    await user.tab();
    expect(next).toHaveFocus();
    await user.tab();
    expect(close).toHaveFocus();

    // and backwards from the first button
    await user.tab({ shift: true });
    expect(next).toHaveFocus();
  });
});
