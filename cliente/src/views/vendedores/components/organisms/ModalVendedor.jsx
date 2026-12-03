/* eslint-disable prettier/prettier */
import React from 'react'
import PropTypes from 'prop-types'
import { Modal } from 'react-bootstrap'
import FormVendedor from './FormVendedor'

export default function ModalVendedor({ show, vendedor, onHide, onSubmit }) {
  return (
    <Modal show={show} onHide={onHide} backdrop="static" centered>
      <Modal.Header closeButton>
        <Modal.Title as="h5">
          <i className={`fa-solid ${vendedor ? 'fa-user-pen' : 'fa-user-plus'} me-2`}></i>
          {vendedor ? 'Editar vendedor' : 'Nuevo vendedor'}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {/* key: reinicia el formulario al cambiar de vendedor */}
        {show && (
          <FormVendedor
            key={vendedor?.id ?? 'nuevo'}
            vendedor={vendedor}
            onSubmit={onSubmit}
            onCancel={onHide}
          />
        )}
      </Modal.Body>
    </Modal>
  )
}

ModalVendedor.propTypes = {
  show: PropTypes.bool.isRequired,
  vendedor: PropTypes.object,
  onHide: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
}
