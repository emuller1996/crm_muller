/* eslint-disable prettier/prettier */
import React from 'react'
import PropTypes from 'prop-types'
import { ESTADOS_VENDEDOR } from '../../domain/vendedor'

export default function EstadoBadge({ estado }) {
  const activo = estado === ESTADOS_VENDEDOR.ACTIVO
  return (
    <span className={`badge rounded-pill ${activo ? 'text-bg-success' : 'text-bg-secondary'}`}>
      <i className={`fa-solid ${activo ? 'fa-circle-check' : 'fa-circle-minus'} me-1`}></i>
      {activo ? 'Activo' : 'Inactivo'}
    </span>
  )
}

EstadoBadge.propTypes = {
  estado: PropTypes.string,
}
