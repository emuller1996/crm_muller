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

// Colombia es UTC-5 todo el ano (sin horario de verano).
const OFFSET = "-05:00";

/** Instante (Date) de las 00:00:00 en Bogota del dia "YYYY-MM-DD". */
export const inicioDiaBogota = (fecha) => new Date(`${fecha}T00:00:00${OFFSET}`);

/** Suma (o resta) dias a una fecha "YYYY-MM-DD" y devuelve "YYYY-MM-DD". */
export const sumarDias = (fecha, n) => {
  const d = new Date(`${fecha}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
