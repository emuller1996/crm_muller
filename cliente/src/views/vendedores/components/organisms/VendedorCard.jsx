/* eslint-disable prettier/prettier */
import React from 'react'
import PropTypes from 'prop-types'
import AvatarIniciales from '../atoms/AvatarIniciales'
import EstadoBadge from '../atoms/EstadoBadge'
import TipoBadge from '../atoms/TipoBadge'
import IconButton from '../atoms/IconButton'
import { estaActivo } from '../../domain/vendedor'

const fechaCorta = (ts) =>
  ts ? new Date(ts).toLocaleDateString('es-CO', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'

export default function VendedorCard({ vendedor, onEditar, onCambiarEstado }) {
  const activo = estaActivo(vendedor)

  return (
    <div
      className="card h-100 border-0 shadow-sm"
      style={{ opacity: activo ? 1 : 0.7, transition: 'opacity .2s' }}
    >
      <div className="card-body d-flex flex-column">
        <div className="d-flex align-items-start gap-3 mb-3">
          <AvatarIniciales nombre={vendedor.nombre} apagado={!activo} />
          <div className="flex-grow-1 overflow-hidden">
            <h6 className="fw-bold mb-1 text-truncate" title={vendedor.nombre}>
              {vendedor.nombre}
            </h6>
            <div className="d-flex flex-wrap gap-1">
              <TipoBadge tipo={vendedor.tipo} />
              <EstadoBadge estado={vendedor.estado} />
            </div>
          </div>
        </div>

        <p
          className="small text-body-secondary mb-3 flex-grow-1"
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
          title={vendedor.descripcion}
        >
          {vendedor.descripcion || <span className="fst-italic">Sin descripcion</span>}
        </p>

        <div className="d-flex align-items-center justify-content-between border-top pt-2">
          <div className="small text-body-secondary text-truncate me-2">
            <i className="fa-regular fa-calendar me-1"></i>
            {fechaCorta(vendedor.creadoEn)}
            {vendedor.creadoPor && (
              <span className="ms-2">
                <i className="fa-solid fa-user me-1"></i>
                {vendedor.creadoPor}
              </span>
            )}
          </div>
          <div className="d-flex gap-1">
            <IconButton
              icon="fa-pen-to-square"
              title="Editar"
              variant="outline-primary"
              onClick={() => onEditar(vendedor)}
            />
            <IconButton
              icon={activo ? 'fa-user-slash' : 'fa-user-check'}
              title={activo ? 'Inhabilitar' : 'Habilitar'}
              variant={activo ? 'outline-danger' : 'outline-success'}
              onClick={() => onCambiarEstado(vendedor)}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

VendedorCard.propTypes = {
  vendedor: PropTypes.shape({
    id: PropTypes.string,
    nombre: PropTypes.string,
    tipo: PropTypes.string,
    descripcion: PropTypes.string,
    estado: PropTypes.string,
    creadoPor: PropTypes.string,
    creadoEn: PropTypes.number,
  }).isRequired,
  onEditar: PropTypes.func.isRequired,
  onCambiarEstado: PropTypes.func.isRequired,
}
