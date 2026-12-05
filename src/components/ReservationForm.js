"use client";

import { useState, useSyncExternalStore } from "react";
import { useForm, ValidationError } from "@formspree/react";
import Link from "next/link";
import { toLocalISODate, formatLongDate, formatTime } from "@/lib/hours";
import { validateReservation, MAX_GUESTS } from "@/lib/reservation";

const FORMSPREE_FORM_ID = "xanddlzl";
const CONTACT_EMAIL = "pizzariaolivetto@gmail.com";

const INITIAL_VALUES = {
  name: "",
  email: "",
  phone: "",
  date: "",
  time: "",
  guests: "",
  message: "",
};

// Date limits only exist in the browser (they depend on today in the user's time
// zone). useSyncExternalStore returns null while the page is prerendered or
// hydrated and the real value right after, without setting state in an effect.
const noopSubscribe = () => () => {};
const getServerDate = () => null;
const getMinDate = () => toLocalISODate();
const getMaxDate = () => {
  const twoMonthsLater = new Date();
  twoMonthsLater.setMonth(twoMonthsLater.getMonth() + 2);
  return toLocalISODate(twoMonthsLater);
};

const baseInputClass =
  "w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none";

export default function ReservationForm() {
  const [state, handleFormspreeSubmit, resetFormspree] = useForm(FORMSPREE_FORM_ID);
  const [values, setValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const minDate = useSyncExternalStore(noopSubscribe, getMinDate, getServerDate);
  const maxDate = useSyncExternalStore(noopSubscribe, getMaxDate, getServerDate);
  const bounds = { minDate, maxDate };

  // Errors are derived from the values, so changing the date also revalidates the time.
  const errors = validateReservation(values, bounds);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
  };

  // The time error is also shown when it becomes invalid because the date changed.
  const getError = (field) => {
    const isVisible =
      submitted || touched[field] || (field === "time" && values.time);
    return isVisible ? errors[field] : undefined;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);

    const firstInvalidField = Object.keys(INITIAL_VALUES).find(
      (field) => errors[field]
    );
    if (firstInvalidField) {
      event.currentTarget.elements[firstInvalidField]?.focus();
      return;
    }

    handleFormspreeSubmit(event);
  };

  const fieldProps = (field) => {
    const error = getError(field);
    return {
      id: field,
      name: field,
      value: values[field],
      onChange: handleChange,
      onBlur: handleBlur,
      "aria-invalid": error ? "true" : undefined,
      "aria-describedby": error ? `${field}-error` : undefined,
      className: `${baseInputClass} ${error ? "border-red-500" : "border-gray-300"}`,
    };
  };

  const renderError = (field) => {
    const error = getError(field);
    if (!error) return null;
    return (
      <p id={`${field}-error`} role="alert" className="mt-1 text-sm text-red-600">
        {error}
      </p>
    );
  };

  // "Make another reservation": clears the Formspree state and every field.
  const handleNewReservation = () => {
    resetFormspree();
    setValues(INITIAL_VALUES);
    setTouched({});
    setSubmitted(false);
  };

  // The values check keeps the card from rendering for an instant with cleared fields
  if (state.succeeded && values.date) {
    return (
      <ReservationConfirmation
        values={values}
        onNewReservation={handleNewReservation}
      />
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 bg-white border p-8 rounded-lg shadow-lg"
    >
      {/* Honeypot: hidden from people, filled in by bots. Formspree discards submissions that fill it. */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="_gotcha">Não preencha este campo</label>
        <input
          type="text"
          id="_gotcha"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-left font-medium mb-2">
          Nome
        </label>
        <input
          type="text"
          autoComplete="name"
          placeholder="Ex: João Silva"
          {...fieldProps("name")}
        />
        {renderError("name")}
        <ValidationError prefix="Nome" field="name" errors={state.errors} />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-left font-medium mb-2">
          E-mail
        </label>
        <input
          type="email"
          autoComplete="email"
          placeholder="exemplo@gmail.com"
          {...fieldProps("email")}
        />
        {renderError("email")}
        <ValidationError prefix="Email" field="email" errors={state.errors} />
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className="block text-left font-medium mb-2">
          Telefone
        </label>
        <input
          type="tel"
          autoComplete="tel"
          placeholder="(XX) XXXXX-XXXX"
          {...fieldProps("phone")}
        />
        {renderError("phone")}
        <ValidationError prefix="Telefone" field="phone" errors={state.errors} />
      </div>

      {/* Date and time */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="date" className="block text-left font-medium mb-2">
            Data da Reserva
          </label>
          <input
            type="date"
            min={bounds.minDate ?? undefined}
            max={bounds.maxDate ?? undefined}
            {...fieldProps("date")}
          />
          {renderError("date")}
        </div>

        <div>
          <label htmlFor="time" className="block text-left font-medium mb-2">
            Hora da Reserva
          </label>
          <input type="time" {...fieldProps("time")} />
          {renderError("time")}
        </div>
      </div>

      {/* Number of guests */}
      <div>
        <label htmlFor="guests" className="block text-left font-medium mb-2">
          Número de pessoas
        </label>
        <input
          type="number"
          min="1"
          max={MAX_GUESTS}
          inputMode="numeric"
          {...fieldProps("guests")}
        />
        {renderError("guests")}
      </div>

      {/* Optional message */}
      <div>
        <label htmlFor="message" className="block text-left font-medium mb-2">
          Mensagem adicional (opcional)
        </label>
        <textarea
          rows="4"
          placeholder="Alguma observação para a reserva..."
          {...fieldProps("message")}
        ></textarea>
      </div>

      {/* Button */}
      <div className="text-center">
        <button
          type="submit"
          disabled={state.submitting}
          className="bg-red-600 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-red-700 transition"
        >
          {state.submitting ? "Enviando..." : "Reservar agora"}
        </button>
      </div>

      {/* Error message: state.errors is a SubmissionError object (or null), not an array.
          The typed data is kept so the person can try again. */}
      {state.errors && (
        <div
          role="alert"
          className="mt-4 rounded-lg border border-red-200 bg-red-50 p-4 text-center text-red-800"
        >
          <p className="font-semibold">Ocorreu um erro ao enviar sua reserva.</p>
          <p className="mt-1 text-sm">
            Seus dados foram mantidos. Tente novamente ou escreva para{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline font-medium">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>
      )}
    </form>
  );
}

// Shown instead of the form after a successful submission.
// It receives focus so keyboard and screen reader users land on it.
function ReservationConfirmation({ values, onNewReservation }) {
  const summary = [
    ["Nome", values.name.trim()],
    ["Data", formatLongDate(values.date)],
    ["Horário", formatTime(values.time)],
    ["Pessoas", values.guests],
    ["E-mail", values.email.trim()],
  ];

  return (
    <section
      role="status"
      tabIndex={-1}
      ref={(element) => element?.focus()}
      className="bg-white border p-8 rounded-lg shadow-lg text-center focus:outline-none"
    >
      <div
        aria-hidden="true"
        className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-800"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <h3 className="text-3xl font-serif font-bold">Reserva recebida!</h3>
      <p className="mt-3 text-gray-700">
        Enviamos sua solicitação. Você receberá a confirmação por e-mail em até 24 horas.
      </p>

      <dl className="mt-6 divide-y rounded-lg border bg-gray-50 text-left">
        {summary.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 px-4 py-3">
            <dt className="font-medium text-gray-600">{label}</dt>
            <dd className="text-right text-gray-900 break-words">{value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-4 text-sm text-gray-600">
        Sua reserva só está confirmada quando você receber nosso e-mail.
      </p>

      <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
        <button
          type="button"
          onClick={onNewReservation}
          className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition cursor-pointer"
        >
          Fazer outra reserva
        </button>
        <Link
          href="/"
          className="px-6 py-3 rounded-lg font-semibold border border-gray-300 hover:bg-gray-100 transition"
        >
          Voltar ao início
        </Link>
      </div>
    </section>
  );
}
