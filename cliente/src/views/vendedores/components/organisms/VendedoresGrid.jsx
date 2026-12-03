/* eslint-disable prettier/prettier */
import React from 'react'
import PropTypes from 'prop-types'
import { Button, Placeholder } from 'react-bootstrap'
import VendedorCard from './VendedorCard'
import EmptyState from '../molecules/EmptyState'

const COL = 'col-12 col-sm-6 col-lg-4 col-xxl-3'

const CardSkeleton = () => (
  <div className="card h-100 border-0 shadow-sm">
    <div className="card-body">
      <Placeholder as="div" animation="glow" className="d-flex gap-3 mb-3">
        <Placeholder className="rounded-circle" style={{ width: 48, height: 48 }} />
        <div className="flex-grow-1">
          <Placeholder xs={8} />
          <Placeholder xs={5} size="sm" />
        </div>
      </Placeholder>
      <Placeholder as="p" animation="glow">
        <Placeholder xs={12} size="sm" /> <Placeholder xs={9} size="sm" />
      </Placeholder>
    </div>
  </div>
)

export default function VendedoresGrid({
  vendedores,
  loading,
  error,
  hayFiltros,
  skeletons = 8,
  onEditar,
  onCambiarEstado,
  onReintentar,
  onLimpiarFiltros,
  onCrear,
}) {
  if (error) {
    return (
      <EmptyState
        icon="fa-plug-circle-exclamation"
        title="No se pudieron cargar los vendedores"
        description={error.message}
        action={
          <Button size="sm" variant="outline-danger" onClick={onReintentar}>
            <i className="fa-solid fa-rotate-right me-1"></i> Reintentar
          </Button>
        }
      />
    )
  }

  // Primera carga: esqueletos. Recargas: se mantiene la grilla atenuada.
  if (loading && vendedores.length === 0) {
    return (
      <div className="row g-3">
        {Array.from({ length: skeletons }).map((_, i) => (
          <div key={i} className={COL}>
            <CardSkeleton />
          </div>
        ))}
      </div>
    )
  }

  if (vendedores.length === 0) {
    return hayFiltros ? (
      <EmptyState
        icon="fa-filter-circle-xmark"
        title="Sin resultados"
        description="Ningun vendedor coincide con los filtros aplicados."
        action={
          <Button size="sm" variant="outline-secondary" onClick={onLimpiarFiltros}>
            Limpiar filtros
          </Button>
        }
      />
    ) : (
      <EmptyState
        icon="fa-user-tie"
        title="Aun no hay vendedores"
        description="Crea el primero para empezar a asignarlo en tus ventas."
        action={
          <Button size="sm" variant="success" className="text-white" onClick={onCrear}>
            <i className="fa-solid fa-plus me-1"></i> Crear vendedor
          </Button>
        }
      />
    )
  }

  return (
    <div
      className="row g-3"
      aria-busy={loading}
      style={{ opacity: loading ? 0.55 : 1, transition: 'opacity .15s' }}
    >
      {vendedores.map((v) => (
        <div key={v.id} className={COL}>
          <VendedorCard vendedor={v} onEditar={onEditar} onCambiarEstado={onCambiarEstado} />
        </div>
      ))}
    </div>
  )
}

VendedoresGrid.propTypes = {
  vendedores: PropTypes.array.isRequired,
  loading: PropTypes.bool,
  error: PropTypes.object,
  hayFiltros: PropTypes.bool,
  skeletons: PropTypes.number,
  onEditar: PropTypes.func.isRequired,
  onCambiarEstado: PropTypes.func.isRequired,
  onReintentar: PropTypes.func.isRequired,
  onLimpiarFiltros: PropTypes.func.isRequired,
  onCrear: PropTypes.func.isRequired,
}
