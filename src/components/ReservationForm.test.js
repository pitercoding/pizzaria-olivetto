import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ReservationForm from "./ReservationForm";

// Formspree is mocked so no request is ever sent
const formspree = vi.hoisted(() => ({
  state: { submitting: false, succeeded: false, errors: null },
  handleSubmit: vi.fn((event) => event.preventDefault()),
  reset: vi.fn(),
}));

vi.mock("@formspree/react", () => ({
  useForm: () => [formspree.state, formspree.handleSubmit, formspree.reset],
  ValidationError: () => null,
}));

// Formspree reports failures as a SubmissionError object, and no failure as null
const SUBMISSION_ERROR = { kind: "error" };

// 2026-12-04 is a Friday. Only Date is faked, so user-event timers keep working.
beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2026, 11, 4, 22, 30));
  formspree.state = { submitting: false, succeeded: false, errors: null };
  formspree.handleSubmit.mockClear();
  formspree.reset.mockClear();
});

afterEach(() => {
  vi.useRealTimers();
});

const setField = (label, value) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });

const fillValidForm = async (user) => {
  await user.type(screen.getByLabelText("Nome"), "Racha Cuca");
  await user.type(screen.getByLabelText("E-mail"), "racha@example.com");
  await user.type(screen.getByLabelText("Telefone"), "(21) 99999-1234");
  setField("Data da Reserva", "2026-12-08"); // Tuesday
  setField("Hora da Reserva", "19:00");
  await user.type(screen.getByLabelText("Número de pessoas"), "4");
};

describe("ReservationForm", () => {
  it("shows an inline error for every required field and does not submit", async () => {
    const user = userEvent.setup();
    render(<ReservationForm />);

    await user.click(screen.getByRole("button", { name: "Reservar agora" }));

    expect(screen.getAllByRole("alert")).toHaveLength(6);
    expect(screen.getByText("Informe seu nome.")).toBeInTheDocument();
    expect(formspree.handleSubmit).not.toHaveBeenCalled();
  });

  it("moves focus to the first invalid field and marks it as invalid", async () => {
    const user = userEvent.setup();
    render(<ReservationForm />);

    await user.click(screen.getByRole("button", { name: "Reservar agora" }));

    const name = screen.getByLabelText("Nome");
    expect(name).toHaveFocus();
    expect(name).toHaveAttribute("aria-invalid", "true");
    expect(name).toHaveAccessibleDescription("Informe seu nome.");
  });

  it("accepts e-mail addresses from any domain", async () => {
    const user = userEvent.setup();
    render(<ReservationForm />);

    await fillValidForm(user);
    await user.clear(screen.getByLabelText("E-mail"));
    await user.type(screen.getByLabelText("E-mail"), "poucas@minhaempresa.com.br");
    await user.click(screen.getByRole("button", { name: "Reservar agora" }));

    expect(formspree.handleSubmit).toHaveBeenCalledTimes(1);
  });

  it("revalidates the time when the date changes", () => {
    render(<ReservationForm />);

    setField("Data da Reserva", "2026-12-08"); // Tuesday: 17:00 to 23:00
    setField("Hora da Reserva", "23:30");
    expect(screen.getByRole("alert")).toHaveTextContent("entre 17:00 e 23:00");

    setField("Data da Reserva", "2026-12-11"); // Friday: until midnight
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();

    setField("Data da Reserva", "2026-12-07"); // Monday: closed
    expect(screen.getByRole("alert")).toHaveTextContent("fechados neste dia");
  });

  it("limits the date to today and two months ahead, in local time", () => {
    render(<ReservationForm />);

    // 22:30 in Brazil is already the next day in UTC; the limit must stay on the 4th
    const date = screen.getByLabelText("Data da Reserva");
    expect(date).toHaveAttribute("min", "2026-12-04");
    expect(date).toHaveAttribute("max", "2027-02-04");
  });

  it("submits a valid reservation through Formspree", async () => {
    const user = userEvent.setup();
    render(<ReservationForm />);

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: "Reservar agora" }));

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(formspree.handleSubmit).toHaveBeenCalledTimes(1);
  });

  it("includes a hidden honeypot field that people cannot reach", () => {
    render(<ReservationForm />);

    const honeypot = document.querySelector('input[name="_gotcha"]');
    expect(honeypot).toBeInTheDocument();
    expect(honeypot).toHaveAttribute("tabindex", "-1");
    expect(honeypot.closest("[aria-hidden='true']")).not.toBeNull();
  });

  it("replaces the form with a confirmation card that summarizes the reservation", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<ReservationForm />);
    await fillValidForm(user);

    formspree.state = { submitting: false, succeeded: true, errors: null };
    rerender(<ReservationForm />);

    const status = screen.getByRole("status");
    expect(status).toHaveFocus();
    expect(screen.getByRole("heading", { name: "Reserva recebida!" })).toBeInTheDocument();
    expect(status).toHaveTextContent("terça-feira, 8 de dezembro de 2026");
    expect(status).toHaveTextContent("19:00");
    expect(status).toHaveTextContent("Racha Cuca");
    expect(status).toHaveTextContent("racha@example.com");
    expect(screen.queryByRole("button", { name: "Reservar agora" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Voltar ao início" })).toHaveAttribute("href", "/");
  });

  it("starts a new reservation with an empty form", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<ReservationForm />);
    await fillValidForm(user);

    formspree.state = { submitting: false, succeeded: true, errors: null };
    rerender(<ReservationForm />);
    await user.click(screen.getByRole("button", { name: "Fazer outra reserva" }));
    expect(formspree.reset).toHaveBeenCalledTimes(1);

    // Formspree's reset clears `succeeded`, which brings the form back
    formspree.state = { submitting: false, succeeded: false, errors: null };
    rerender(<ReservationForm />);
    expect(screen.getByLabelText("Nome")).toHaveValue("");
    expect(screen.getByLabelText("Número de pessoas")).toHaveValue(null);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("keeps the typed data and offers the contact e-mail when Formspree fails", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<ReservationForm />);
    await fillValidForm(user);

    formspree.state = { submitting: false, succeeded: false, errors: SUBMISSION_ERROR };
    rerender(<ReservationForm />);

    expect(screen.getByRole("alert")).toHaveTextContent("Ocorreu um erro ao enviar sua reserva");
    expect(screen.getByRole("link", { name: "pizzariaolivetto@gmail.com" })).toHaveAttribute(
      "href",
      "mailto:pizzariaolivetto@gmail.com"
    );
    expect(screen.getByLabelText("Nome")).toHaveValue("Racha Cuca");
    expect(screen.getByRole("button", { name: "Reservar agora" })).toBeEnabled();
  });

  it("disables the button while submitting", () => {
    formspree.state = { submitting: true, succeeded: false, errors: null };
    render(<ReservationForm />);

    expect(screen.getByRole("button", { name: "Enviando..." })).toBeDisabled();
  });
});
