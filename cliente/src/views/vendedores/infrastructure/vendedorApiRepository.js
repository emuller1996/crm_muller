/* eslint-disable prettier/prettier */
// ─── Adaptador (adapter): API REST con axios ────────────────────────────────
// Implementa el puerto VendedorRepository contra el backend /vendedores.
// Traduce los errores de axios a Error simples, para que la capa de
// aplicacion no dependa de axios.
import axios from 'axios'
import { toVendedor } from '../domain/vendedor'
import { assertVendedorRepository } from '../domain/vendedorRepository'

const BASE = '/vendedores'

const limpiarParams = (obj) =>
  Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined && v !== null && v !== ''),
  )

const traducirError = (error) => {
  if (axios.isCancel(error)) {
    const cancel = new Error('Peticion cancelada')
    cancel.cancelada = true
    return cancel
  }
  const err = new Error(
    error?.response?.data?.message ?? error?.message ?? 'Ocurrio un error inesperado.',
  )
  err.status = error?.response?.status
  return err
}

const request = async (fn) => {
  try {
    const { data } = await fn()
    return data
  } catch (error) {
    throw traducirError(error)
  }
}

/**
 * @param {string} token  access-token del usuario
 * @returns {import('../domain/vendedorRepository').VendedorRepository}
 */
export const createVendedorApiRepository = (token) => {
  const headers = { 'access-token': token }

  return assertVendedorRepository({
    async listar({ page, perPage, search, tipo, estado }, { signal } = {}) {
      const data = await request(() =>
        axios.get(`${BASE}/pagination`, {
          headers,
          signal,
          params: limpiarParams({ page, perPage, search, tipo, estado }),
        }),
      )
      return {
        items: (data?.data ?? []).map(toVendedor),
        total: data?.total ?? 0,
        totalPages: data?.total_pages ?? 0,
      }
    },

    async listarActivos() {
      const data = await request(() => axios.get(`${BASE}/activos`, { headers }))
      return (data ?? []).map((v) => ({ id: v._id, nombre: v.nombre ?? '', tipo: v.tipo }))
    },

    crear: (payload) => request(() => axios.post(BASE, payload, { headers })),

    actualizar: (id, payload) => request(() => axios.put(`${BASE}/${id}`, payload, { headers })),

    cambiarEstado: (id, estado) =>
      request(() => axios.patch(`${BASE}/${id}/estado`, { estado }, { headers })),
  })
}
