/* eslint-disable prettier/prettier */
// ─── Aplicacion: casos de uso de Vendedores ─────────────────────────────────
// Recibe el repositorio por parametro (inyeccion de dependencias): no sabe si
// los datos vienen de la API, de un mock o de otra fuente.
import { useCallback, useEffect, useRef, useState } from 'react'
import { estadoOpuesto, toVendedorPayload } from '../domain/vendedor'

export const FILTROS_INICIALES = Object.freeze({
  page: 1,
  perPage: 12,
  search: '',
  tipo: '',
  estado: '',
})

const PAGINA_VACIA = { items: [], total: 0, totalPages: 0 }

/**
 * @param {import('../domain/vendedorRepository').VendedorRepository} repository
 */
export const useVendedores = (repository) => {
  const [filtros, setFiltros] = useState(FILTROS_INICIALES)
  const [pagina, setPagina] = useState(PAGINA_VACIA)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [version, setVersion] = useState(0)
  const controllerRef = useRef(null)

  // Listar: cada cambio de filtros cancela la peticion anterior, asi una
  // respuesta lenta nunca pisa a una mas reciente.
  useEffect(() => {
    controllerRef.current?.abort()
    const controller = new AbortController()
    controllerRef.current = controller

    setLoading(true)
    setError(null)
    repository
      .listar(filtros, { signal: controller.signal })
      .then((res) => {
        if (controller.signal.aborted) return
        // Si la pagina quedo vacia (p. ej. tras inhabilitar el ultimo), retrocede una
        if (res.items.length === 0 && filtros.page > 1 && res.totalPages > 0) {
          setFiltros((f) => ({ ...f, page: Math.min(f.page - 1, res.totalPages) }))
          return
        }
        setPagina(res)
      })
      .catch((err) => {
        if (err?.cancelada || controller.signal.aborted) return
        setError(err)
        setPagina(PAGINA_VACIA)
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [repository, filtros, version])

  const recargar = useCallback(() => setVersion((v) => v + 1), [])

  /** Cambia un filtro; cualquier filtro distinto de la pagina vuelve a la pagina 1. */
  const setFiltro = useCallback((campo, valor) => {
    setFiltros((f) => {
      if (f[campo] === valor) return f
      return campo === 'page' ? { ...f, page: valor } : { ...f, [campo]: valor, page: 1 }
    })
  }, [])

  const limpiarFiltros = useCallback(() => setFiltros(FILTROS_INICIALES), [])

  /** Crea (vendedor = null) o actualiza. Devuelve el mensaje del servidor. */
  const guardar = useCallback(
    async (vendedor, valores) => {
      const payload = toVendedorPayload(valores)
      const res = vendedor
        ? await repository.actualizar(vendedor.id, payload)
        : await repository.crear(payload)
      recargar()
      return res?.message ?? 'Vendedor guardado.'
    },
    [repository, recargar],
  )

  /** Habilita o inhabilita segun su estado actual. */
  const alternarEstado = useCallback(
    async (vendedor) => {
      const res = await repository.cambiarEstado(vendedor.id, estadoOpuesto(vendedor))
      recargar()
      return res?.message ?? 'Estado actualizado.'
    },
    [repository, recargar],
  )

  const hayFiltros = !!(filtros.search || filtros.tipo || filtros.estado)

  return {
    filtros,
    vendedores: pagina.items,
    total: pagina.total,
    totalPages: pagina.totalPages,
    loading,
    error,
    hayFiltros,
    setFiltro,
    limpiarFiltros,
    recargar,
    guardar,
    alternarEstado,
  }
}
