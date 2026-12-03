/* eslint-disable prettier/prettier */
import React from 'react'
import PropTypes from 'prop-types'
import { iniciales } from '../../domain/vendedor'

export default function AvatarIniciales({ nombre, apagado, size = 48 }) {
  return (
    <div
      aria-hidden="true"
      className="rounded-circle d-flex align-items-center justify-content-center fw-bold flex-shrink-0"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        color: apagado ? 'var(--cui-secondary-color)' : '#fff',
        background: apagado
          ? 'var(--cui-tertiary-bg, #f3f4f7)'
          : 'linear-gradient(135deg, var(--cui-primary, #5856d6), #8a88f0)',
      }}
    >
      {iniciales(nombre)}
    </div>
  )
}

AvatarIniciales.propTypes = {
  nombre: PropTypes.string,
  apagado: PropTypes.bool,
  size: PropTypes.number,
}
