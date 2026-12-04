import { validateReservationTime, formatTime } from "@/lib/hours";

export const MAX_GUESTS = 10;

const NAME_PATTERN = /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ '-]*$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\([1-9]{2}\)\s?[0-9]{4,5}-[0-9]{4}$/;

// Validates the reservation form values.
// `minDate` and `maxDate` are YYYY-MM-DD strings (or null when not known yet).
// Returns an object with one error message per invalid field (empty when valid).
export function validateReservation(values, { minDate = null, maxDate = null } = {}) {
  const errors = {};

  const name = values.name.trim();
  if (!name) {
    errors.name = "Informe seu nome.";
  } else if (!NAME_PATTERN.test(name)) {
    errors.name = "Digite apenas letras.";
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = "Informe seu e-mail.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Informe um e-mail válido, como nome@exemplo.com.";
  }

  const phone = values.phone.trim();
  if (!phone) {
    errors.phone = "Informe seu telefone.";
  } else if (!PHONE_PATTERN.test(phone)) {
    errors.phone = "Digite no formato (XX) XXXXX-XXXX.";
  }

  if (!values.date) {
    errors.date = "Escolha a data da reserva.";
  } else if (minDate && values.date < minDate) {
    errors.date = "Escolha uma data a partir de hoje.";
  } else if (maxDate && values.date > maxDate) {
    errors.date = "Reservas só podem ser feitas com até 2 meses de antecedência.";
  }

  if (!values.time) {
    errors.time = "Escolha o horário da reserva.";
  } else if (values.date && !errors.date) {
    const result = validateReservationTime(values.date, values.time);
    if (!result.valid && result.reason === "closed") {
      errors.time = "Estamos fechados neste dia. Escolha outra data.";
    } else if (!result.valid) {
      errors.time = `O horário disponível neste dia é entre ${formatTime(result.open)} e ${formatTime(result.close)}.`;
    }
  }

  const guests = Number(values.guests);
  if (!values.guests) {
    errors.guests = "Informe o número de pessoas.";
  } else if (!Number.isInteger(guests) || guests < 1 || guests > MAX_GUESTS) {
    errors.guests = `O número de pessoas deve ser de 1 a ${MAX_GUESTS}.`;
  }

  return errors;
}
