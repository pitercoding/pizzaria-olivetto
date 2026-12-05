"use client";

import { useState, useSyncExternalStore } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { toLocalISODate } from "@/lib/hours";
import { validateReservation, MAX_GUESTS } from "@/lib/reservation";

const FORMSPREE_FORM_ID = "xanddlzl";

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
  const [state, handleFormspreeSubmit] = useForm(FORMSPREE_FORM_ID);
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

      {/* Nome */}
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

      {/* E-mail */}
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

      {/* Telefone */}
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

      {/* Data e Hora */}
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

      {/* Número de pessoas */}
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

      {/* Mensagem opcional */}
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

      {/* Botão */}
      <div className="text-center">
        <button
          type="submit"
          disabled={state.submitting}
          className="bg-red-600 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-red-700 transition"
        >
          {state.submitting ? "Enviando..." : "Reservar agora"}
        </button>
      </div>

      {/* Mensagens de sucesso/erro */}
      {state.succeeded && (
        <p role="status" className="text-green-600 mt-4 text-center">
          Reserva enviada com sucesso! Aguarde nossa confirmação por E-mail
          dentro de até 24 horas.
        </p>
      )}
      {state.errors?.length > 0 && (
        <p role="alert" className="text-red-600 mt-4 text-center">
          Ocorreu um erro. Por favor, tente novamente.
        </p>
      )}
    </form>
  );
}
