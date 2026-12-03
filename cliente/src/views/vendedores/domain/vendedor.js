/* eslint-disable prettier/prettier */
// ─── Dominio: Vendedor ───────────────────────────────────────────────────────
// Reglas y datos del negocio. No depende de React, axios ni de la UI.

export const TIPOS_VENDEDOR = Object.freeze({
  INTERNO: 'interno',
  EXTERNO: 'externo',
})

export const ESTADOS_VENDEDOR = Object.freeze({
  ACTIVO: 'activo',
  INACTIVO: 'inactivo',
})

export const TIPO_OPTIONS = [
  { value: TIPOS_VENDEDOR.INTERNO, label: 'Interno', icon: 'fa-building-user' },
  { value: TIPOS_VENDEDOR.EXTERNO, label: 'Externo', icon: 'fa-person-walking-luggage' },
]

export const ESTADO_OPTIONS = [
  { value: ESTADOS_VENDEDOR.ACTIVO, label: 'Activo' },
  { value: ESTADOS_VENDEDOR.INACTIVO, label: 'Inactivo' },
]

export const NOMBRE_MAX = 120
export const DESCRIPCION_MAX = 500

/**
 * @typedef {Object} Vendedor
 * @property {string}  id
 * @property {string}  nombre
 * @property {'interno'|'externo'} tipo
 * @property {string}  descripcion
 * @property {'activo'|'inactivo'} estado
 * @property {string|null} creadoPor
 * @property {number|null} creadoEn  timestamp ms
 */

/** Convierte el documento crudo de la API en una entidad Vendedor. */
export const toVendedor = (raw = {}) => ({
  id: raw._id,
  nombre: raw.nombre ?? '',
  tipo: raw.tipo ?? TIPOS_VENDEDOR.INTERNO,
  descripcion: raw.descripcion ?? '',
  estado: raw.estado ?? ESTADOS_VENDEDOR.ACTIVO,
  creadoPor: raw.user_create?.name ?? null,
  creadoEn: raw.createdTime ?? null,
})

/** Datos que se envian al crear / actualizar. */
export const toVendedorPayload = ({ nombre, tipo, descripcion }) => ({
  nombre: (nombre ?? '').trim(),
  tipo,
  descripcion: (descripcion ?? '').trim(),
})

export const vendedorVacio = () => ({
  nombre: '',
  tipo: TIPOS_VENDEDOR.INTERNO,
  descripcion: '',
})

export const estaActivo = (vendedor) => vendedor?.estado === ESTADOS_VENDEDOR.ACTIVO

export const estadoOpuesto = (vendedor) =>
  estaActivo(vendedor) ? ESTADOS_VENDEDOR.INACTIVO : ESTADOS_VENDEDOR.ACTIVO

export const tipoLabel = (tipo) => TIPO_OPTIONS.find((t) => t.value === tipo)?.label ?? tipo

export const iniciales = (nombre = '') =>
  nombre
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('') || '?'

/** Reglas de validacion (formato react-hook-form). */
export const reglasVendedor = {
  nombre: {
    required: 'El nombre es obligatorio.',
    validate: (v) => !!v?.trim() || 'El nombre es obligatorio.',
    maxLength: { value: NOMBRE_MAX, message: `Maximo ${NOMBRE_MAX} caracteres.` },
  },
  tipo: {
    required: 'Selecciona el tipo.',
    validate: (v) => Object.values(TIPOS_VENDEDOR).includes(v) || 'Tipo no valido.',
  },
  descripcion: {
    maxLength: { value: DESCRIPCION_MAX, message: `Maximo ${DESCRIPCION_MAX} caracteres.` },
  },
}
