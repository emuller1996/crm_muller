/* eslint-disable prettier/prettier */
import React from 'react'
import PropTypes from 'prop-types'
import { TIPO_OPTIONS, TIPOS_VENDEDOR } from '../../domain/vendedor'

export default function TipoBadge({ tipo }) {
  const opcion = TIPO_OPTIONS.find((t) => t.value === tipo)
  const interno = tipo === TIPOS_VENDEDOR.INTERNO
  return (
    <span className={`badge rounded-pill ${interno ? 'text-bg-primary' : 'text-bg-warning'}`}>
      <i className={`fa-solid ${opcion?.icon ?? 'fa-user'} me-1`}></i>
      {opcion?.label ?? tipo}
    </span>
  )
}

TipoBadge.propTypes = {
  tipo: PropTypes.string,
}
