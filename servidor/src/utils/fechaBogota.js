// Fecha y hora actuales en Colombia (America/Bogota), sin depender de la zona
// horaria del servidor.

const ZONA = "America/Bogota";

/** Hora actual en Bogota, formato 24h "HH:mm:ss". */
export const horaBogota = (date = new Date()) =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: ZONA,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).format(date);

/** Fecha actual en Bogota, formato "YYYY-MM-DD". */
export const fechaBogota = (date = new Date()) =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: ZONA,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
