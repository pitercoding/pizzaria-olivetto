import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FAQ from "./FAQ";

describe("FAQ", () => {
  it("renders every question collapsed", () => {
    render(<FAQ />);
    const questions = screen.getAllByRole("button");
    expect(questions).toHaveLength(5);
    questions.forEach((button) =>
      expect(button).toHaveAttribute("aria-expanded", "false")
    );
  });

  it("opens an answer when its question is clicked", async () => {
    const user = userEvent.setup();
    render(<FAQ />);

    const question = screen.getByRole("button", { name: "Cães são permitidos?" });
    await user.click(question);

    expect(question).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(/sempre bem-vindos/)).toBeInTheDocument();
  });

  it("keeps only one answer open at a time", async () => {
    const user = userEvent.setup();
    render(<FAQ />);

    const first = screen.getByRole("button", { name: "Como posso reservar?" });
    const second = screen.getByRole("button", { name: "Como posso pagar?" });

    await user.click(first);
    await user.click(second);

    expect(first).toHaveAttribute("aria-expanded", "false");
    expect(second).toHaveAttribute("aria-expanded", "true");
  });

  it("closes an open answer when its question is clicked again", async () => {
    const user = userEvent.setup();
    render(<FAQ />);

    const question = screen.getByRole("button", { name: "Como posso pagar?" });
    await user.click(question);
    await user.click(question);

    expect(question).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText(/PIX, dinheiro/)).not.toBeInTheDocument();
  });

  it("can be operated with the keyboard", async () => {
    const user = userEvent.setup();
    render(<FAQ />);

    await user.tab();
    await user.keyboard("{Enter}");

    expect(screen.getByRole("button", { name: "Como posso reservar?" })).toHaveAttribute(
      "aria-expanded",
      "true"
    );
  });
});
