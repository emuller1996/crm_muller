/* eslint-disable prettier/prettier */
import React, { useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { Button, Modal, Spinner } from 'react-bootstrap'
import { estaActivo } from '../../domain/vendedor'

/** Confirmacion para habilitar / inhabilitar un vendedor. */
export default function ConfirmEstadoModal({ vendedor: vendedorProp, onHide, onConfirm }) {
  const [enviando, setEnviando] = useState(false)
  // Conserva el ultimo vendedor para que el texto no cambie mientras el modal se cierra
  const ultimoRef = useRef(vendedorProp)
  if (vendedorProp) ultimoRef.current = vendedorProp
  const vendedor = ultimoRef.current
  const activo = estaActivo(vendedor)

  const confirmar = async () => {
    setEnviando(true)
    try {
      await onConfirm(vendedor)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <Modal show={!!vendedorProp} onHide={() => !enviando && onHide()} centered>
      <Modal.Body className="text-center p-4">
        <div
          className={`mx-auto mb-3 rounded-circle d-flex align-items-center justify-content-center ${
            activo ? 'bg-danger-subtle text-danger' : 'bg-success-subtle text-success'
          }`}
          style={{ width: 64, height: 64 }}
        >
          <i className={`fa-solid ${activo ? 'fa-user-slash' : 'fa-user-check'} fa-xl`}></i>
        </div>
        <h5 className="fw-bold">{activo ? 'Inhabilitar vendedor' : 'Habilitar vendedor'}</h5>
        <p className="text-body-secondary mb-4">
          {activo ? (
            <>
              <strong>{vendedor?.nombre}</strong> dejara de estar disponible para nuevas ventas.
              Sus datos e historial se conservan y puedes habilitarlo de nuevo cuando quieras.
            </>
          ) : (
            <>
              <strong>{vendedor?.nombre}</strong> volvera a estar disponible para asignarlo en
              ventas.
            </>
          )}
        </p>
        <div className="d-flex gap-2 justify-content-center">
          <Button variant="outline-secondary" onClick={onHide} disabled={enviando}>
            Cancelar
          </Button>
          <Button
            variant={activo ? 'danger' : 'success'}
            className="text-white"
            onClick={confirmar}
            disabled={enviando}
          >
            {enviando && <Spinner size="sm" className="me-1" />}
            {activo ? 'Si, inhabilitar' : 'Si, habilitar'}
          </Button>
        </div>
      </Modal.Body>
    </Modal>
  )
}

ConfirmEstadoModal.propTypes = {
  vendedor: PropTypes.object,
  onHide: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
}
