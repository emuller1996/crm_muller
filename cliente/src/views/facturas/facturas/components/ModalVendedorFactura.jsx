/* eslint-disable prettier/prettier */
import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { Button, Modal, Spinner } from 'react-bootstrap'
import toast from 'react-hot-toast'
import { useFacturas } from '../../../../hooks/useFacturas'
import SelectVendedor from '../../../vendedores/components/molecules/SelectVendedor'

/**
 * Modal para establecer, cambiar o quitar el vendedor de una factura.
 * factura: la factura seleccionada (null = cerrado).
 * onSaved(): se llama despues de guardar, para recargar la tabla.
 */
export default function ModalVendedorFactura({ factura, onHide, onSaved }) {
  const { asignarVendedorFactura } = useFacturas()
  const [vendedorId, setVendedorId] = useState(null)
  const [guardando, setGuardando] = useState(false)

  const actualId = factura?.vendedor_id ?? null
  const actualNombre = factura?.vendedor?.nombre ?? (actualId ? 'No disponible' : null)

  // Al abrir con otra factura, parte del vendedor que ya tiene
  useEffect(() => {
    if (factura) setVendedorId(factura.vendedor_id ?? null)
  }, [factura])

  const sinCambios = (vendedorId ?? null) === actualId

  const guardar = async (id) => {
    if (!factura) return
    setGuardando(true)
    try {
      const { data } = await asignarVendedorFactura(factura._id, id)
      toast.success(data?.message ?? 'Vendedor actualizado.')
      onSaved?.()
      onHide()
    } catch (error) {
      toast.error(error?.response?.data?.message ?? 'No se pudo actualizar el vendedor.')
    } finally {
      setGuardando(false)
    }
  }

  return (
    <Modal show={!!factura} onHide={() => !guardando && onHide()} centered>
      <Modal.Header closeButton={!guardando}>
        <Modal.Title as="h5">
          <i className="fa-solid fa-user-tie me-2 text-primary"></i>
          {actualId ? 'Cambiar vendedor' : 'Establecer vendedor'}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="d-flex justify-content-between align-items-center p-2 mb-3 rounded-3 bg-body-tertiary small">
          <span>
            <i className="fa-solid fa-file-invoice me-1 text-body-secondary"></i>
            Factura <strong>FV-{factura?.numero_factura}</strong>
          </span>
          <span className="text-body-secondary">
            {factura?.client_id === 'cliente_mostrador'
              ? 'CLIENTE DE MOSTRADOR'
              : (factura?.client?.name ?? '')}
          </span>
        </div>

        <div className="mb-3 small">
          <span className="text-body-secondary">Vendedor actual: </span>
          {actualNombre ? (
            <strong>{actualNombre}</strong>
          ) : (
            <span className="fst-italic text-body-secondary">Sin vendedor</span>
          )}
        </div>

        <label htmlFor="modal_vendedor_id" className="form-label fw-semibold">
          Nuevo vendedor
        </label>
        <SelectVendedor
          inputId="modal_vendedor_id"
          value={vendedorId}
          isDisabled={guardando}
          onChange={(id) => setVendedorId(id)}
        />
        <div className="form-text">Deja el campo vacio para quitar el vendedor de la factura.</div>
      </Modal.Body>
      <Modal.Footer className="justify-content-between">
        <div>
          {actualId && (
            <Button
              variant="outline-danger"
              size="sm"
              disabled={guardando}
              onClick={() => guardar(null)}
            >
              <i className="fa-solid fa-user-xmark me-1"></i>
              Quitar vendedor
            </Button>
          )}
        </div>
        <div className="d-flex gap-2">
          <Button variant="outline-secondary" onClick={onHide} disabled={guardando}>
            Cancelar
          </Button>
          <Button
            variant="primary"
            className="text-white"
            disabled={guardando || sinCambios}
            onClick={() => guardar(vendedorId)}
          >
            {guardando ? (
              <Spinner size="sm" className="me-1" />
            ) : (
              <i className="fa-solid fa-floppy-disk me-1"></i>
            )}
            Guardar
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  )
}

ModalVendedorFactura.propTypes = {
  factura: PropTypes.object,
  onHide: PropTypes.func.isRequired,
  onSaved: PropTypes.func,
}
