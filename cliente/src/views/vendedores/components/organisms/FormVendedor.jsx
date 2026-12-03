/* eslint-disable prettier/prettier */
import React from 'react'
import PropTypes from 'prop-types'
import { Button, Form, Spinner } from 'react-bootstrap'
import { Controller, useForm } from 'react-hook-form'
import {
  DESCRIPCION_MAX,
  TIPO_OPTIONS,
  reglasVendedor,
  vendedorVacio,
} from '../../domain/vendedor'

/**
 * Formulario de crear / editar vendedor. No llama a la API: entrega los
 * valores en onSubmit (async) y muestra el estado de envio.
 */
export default function FormVendedor({ vendedor, onSubmit, onCancel }) {
  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: vendedor
      ? { nombre: vendedor.nombre, tipo: vendedor.tipo, descripcion: vendedor.descripcion }
      : vendedorVacio(),
  })

  const descripcion = watch('descripcion') ?? ''

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <Form.Group className="mb-3" controlId="vendedor-nombre">
        <Form.Label>Nombre *</Form.Label>
        <Form.Control
          {...register('nombre', reglasVendedor.nombre)}
          type="text"
          autoFocus
          placeholder="Ej. Laura Gomez"
          isInvalid={!!errors.nombre}
        />
        <Form.Control.Feedback type="invalid">{errors.nombre?.message}</Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label id="vendedor-tipo-label">Tipo *</Form.Label>
        <Controller
          control={control}
          name="tipo"
          rules={reglasVendedor.tipo}
          render={({ field: { value, onChange } }) => (
            <div className="row g-2" role="radiogroup" aria-labelledby="vendedor-tipo-label">
              {TIPO_OPTIONS.map((t) => {
                const sel = value === t.value
                return (
                  <div key={t.value} className="col-6">
                    <button
                      type="button"
                      role="radio"
                      aria-checked={sel}
                      onClick={() => onChange(t.value)}
                      className={`btn w-100 py-3 d-flex flex-column align-items-center gap-1 ${
                        sel ? 'btn-primary text-white' : 'btn-outline-secondary'
                      }`}
                    >
                      <i className={`fa-solid ${t.icon} fa-lg`}></i>
                      <span className="fw-semibold">{t.label}</span>
                    </button>
                  </div>
                )
              })}
            </div>
          )}
        />
        {errors.tipo && <div className="invalid-feedback d-block">{errors.tipo.message}</div>}
      </Form.Group>

      <Form.Group className="mb-1" controlId="vendedor-descripcion">
        <Form.Label>Descripcion</Form.Label>
        <Form.Control
          {...register('descripcion', reglasVendedor.descripcion)}
          as="textarea"
          rows={3}
          maxLength={DESCRIPCION_MAX}
          placeholder="Zona, horario, comision, observaciones..."
          isInvalid={!!errors.descripcion}
        />
        <Form.Control.Feedback type="invalid">{errors.descripcion?.message}</Form.Control.Feedback>
      </Form.Group>
      <div className="text-end small text-body-secondary mb-3">
        {descripcion.length}/{DESCRIPCION_MAX}
      </div>

      <div className="d-flex gap-2 justify-content-end border-top pt-3">
        <Button type="button" variant="outline-secondary" onClick={onCancel} disabled={isSubmitting}>
          Cancelar
        </Button>
        <Button type="submit" variant="success" className="text-white" disabled={isSubmitting}>
          {isSubmitting ? (
            <Spinner size="sm" className="me-1" />
          ) : (
            <i className="fa-solid fa-floppy-disk me-1"></i>
          )}
          {vendedor ? 'Guardar cambios' : 'Crear vendedor'}
        </Button>
      </div>
    </form>
  )
}

FormVendedor.propTypes = {
  vendedor: PropTypes.object,
  onSubmit: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
}
