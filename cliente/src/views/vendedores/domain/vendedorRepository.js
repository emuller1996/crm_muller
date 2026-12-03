/* eslint-disable prettier/prettier */
// ─── Puerto (port) ───────────────────────────────────────────────────────────
// Contrato que la capa de aplicacion necesita. Cualquier adaptador (API REST,
// mock para pruebas, cache local...) debe cumplirlo.

/**
 * @typedef {Object} FiltrosVendedor
 * @property {number} page
 * @property {number} perPage
 * @property {string} [search]
 * @property {''|'interno'|'externo'} [tipo]
 * @property {''|'activo'|'inactivo'} [estado]
 */

/**
 * @typedef {Object} PaginaVendedores
 * @property {import('./vendedor').Vendedor[]} items
 * @property {number} total
 * @property {number} totalPages
 */

/**
 * @typedef {Object} VendedorRepository
 * @property {(filtros: FiltrosVendedor) => Promise<PaginaVendedores>} listar
 * @property {() => Promise<{id:string,nombre:string,tipo:string}[]>} listarActivos  max. 100, para selectores
 * @property {(data: {nombre:string,tipo:string,descripcion:string}) => Promise<{message:string}>} crear
 * @property {(id: string, data: {nombre:string,tipo:string,descripcion:string}) => Promise<{message:string}>} actualizar
 * @property {(id: string, estado: 'activo'|'inactivo') => Promise<{message:string}>} cambiarEstado
 */

const METODOS = ['listar', 'listarActivos', 'crear', 'actualizar', 'cambiarEstado']

/** Verifica en desarrollo que un adaptador cumple el puerto. */
export const assertVendedorRepository = (repo) => {
  const faltan = METODOS.filter((m) => typeof repo?.[m] !== 'function')
  if (faltan.length) {
    throw new Error(`VendedorRepository incompleto, faltan: ${faltan.join(', ')}`)
  }
  return repo
}
