/* eslint-disable prettier/prettier */
// ─── Pagina: Vendedores ──────────────────────────────────────────────────────
// Composicion: adaptador (infraestructura) → casos de uso (aplicacion) → UI.
import React, { useState } from 'react'
import { CContainer } from '@coreui/react'
import { Button } from 'react-bootstrap'
import toast from 'react-hot-toast'
import { useVendedorApiRepository } from './infrastructure/useVendedorApiRepository'
import { useVendedores } from './application/useVendedores'
import VendedoresToolbar from './components/organisms/VendedoresToolbar'
import VendedoresGrid from './components/organisms/VendedoresGrid'
import ModalVendedor from './components/organisms/ModalVendedor'
import ConfirmEstadoModal from './components/organisms/ConfirmEstadoModal'
import Pagination from './components/molecules/Pagination'

export default function VendedoresPage() {
  const repository = useVendedorApiRepository()
  const {
    filtros,
    vendedores,
    total,
    totalPages,
    loading,
    error,
    hayFiltros,
    setFiltro,
    limpiarFiltros,
    recargar,
    guardar,
    alternarEstado,
  } = useVendedores(repository)

  // Modal crear/editar. El vendedor se conserva al cerrar para que el titulo
  // no cambie durante la animacion.
  const [modal, setModal] = useState({ show: false, vendedor: null })
  const [porCambiarEstado, setPorCambiarEstado] = useState(null)

  const abrirCrear = () => setModal({ show: true, vendedor: null })
  const abrirEditar = (vendedor) => setModal({ show: true, vendedor })
  const cerrarModal = () => setModal((m) => ({ ...m, show: false }))

  const onGuardar = async (valores) => {
    try {
      toast.success(await guardar(modal.vendedor, valores))
      cerrarModal()
    } catch (err) {
      toast.error(err.message)
    }
  }

  const onConfirmarEstado = async (vendedor) => {
    try {
      toast.success(await alternarEstado(vendedor))
      setPorCambiarEstado(null)
    } catch (err) {
      toast.error(err.message)
    }
  }

  return (
    <CContainer fluid>
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        <div>
          <h4 className="fw-bold mb-0">
            <i className="fa-solid fa-user-tie me-2 text-primary"></i>
            Vendedores
          </h4>
          <small className="text-body-secondary">
            {total} {total === 1 ? 'vendedor' : 'vendedores'}
            {hayFiltros ? ' encontrados' : ' registrados'}
          </small>
        </div>
        <Button variant="success" className="text-white" onClick={abrirCrear}>
          <i className="fa-solid fa-plus me-1"></i> Nuevo vendedor
        </Button>
      </div>

      <div className="mb-3">
        <VendedoresToolbar
          filtros={filtros}
          hayFiltros={hayFiltros}
          onFiltro={setFiltro}
          onLimpiar={limpiarFiltros}
        />
      </div>

      <VendedoresGrid
        vendedores={vendedores}
        loading={loading}
        error={error}
        hayFiltros={hayFiltros}
        skeletons={Math.min(filtros.perPage, 8)}
        onEditar={abrirEditar}
        onCambiarEstado={setPorCambiarEstado}
        onReintentar={recargar}
        onLimpiarFiltros={limpiarFiltros}
        onCrear={abrirCrear}
      />

      {!error && total > 0 && (
        <div className="mt-4">
          <Pagination
            page={filtros.page}
            totalPages={totalPages}
            total={total}
            perPage={filtros.perPage}
            disabled={loading}
            onPageChange={(p) => setFiltro('page', p)}
            onPerPageChange={(n) => setFiltro('perPage', n)}
          />
        </div>
      )}

      <ModalVendedor
        show={modal.show}
        vendedor={modal.vendedor}
        onHide={cerrarModal}
        onSubmit={onGuardar}
      />

      <ConfirmEstadoModal
        vendedor={porCambiarEstado}
        onHide={() => setPorCambiarEstado(null)}
        onConfirm={onConfirmarEstado}
      />
    </CContainer>
  )
}
