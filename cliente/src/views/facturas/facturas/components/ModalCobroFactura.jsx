/* eslint-disable prettier/prettier */
import React, { useEffect, useRef, useState } from 'react'
import { Form, Modal, Spinner } from 'react-bootstrap'
import CurrencyInput from 'react-currency-input-field'
import PropTypes from 'prop-types'
import { ViewDollar } from '../../../../utils'

const styles = `
  .cobro-total {
    border-radius: .75rem;
    background: rgba(46, 184, 92, .1);
    border: 1px solid rgba(46, 184, 92, .35);
  }
  .cobro-option {
    border: 2px solid var(--cui-border-color, #dbdfe6);
    border-radius: .9rem;
    background: var(--cui-body-bg, #fff);
    width: 100%;
    padding: 1.1rem .75rem;
    transition: transform .15s ease, box-shadow .15s ease, border-color .15s ease;
  }
  .cobro-option:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 6px 18px rgba(0, 0, 0, .08);
  }
  .cobro-option:disabled { opacity: .6; cursor: not-allowed; }
  .cobro-option.sin-imprimir:hover:not(:disabled) { border-color: #2eb85c; }
  .cobro-option.con-imprimir:hover:not(:disabled) { border-color: #3399ff; }
  .cobro-option .cobro-icon {
    width: 56px; height: 56px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto .6rem; font-size: 1.5rem; color: #fff;
  }
  .cobro-mixto {
    border: 1px solid var(--cui-border-color, #dbdfe6);
    border-radius: .75rem;
  }
  .cobro-resumen {
    border: 1px solid var(--cui-border-color, #dbdfe6);
    border-radius: .75rem;
    background: var(--cui-tertiary-bg, #f8f9fb);
  }
  .cobro-resumen .resumen-item {
    display: flex; align-items: flex-start; gap: .6rem; min-width: 0;
  }
  .cobro-resumen .resumen-icon {
    width: 32px; height: 32px; min-width: 32px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    background: var(--cui-body-bg, #fff); color: var(--cui-primary, #5856d6);
    font-size: .85rem;
  }
  .cobro-resumen .resumen-label {
    font-size: .72rem; text-transform: uppercase; letter-spacing: .03em;
    color: var(--cui-secondary-color, #6b7785);
  }
  .cobro-resumen .resumen-valor {
    font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .cobro-vence {
    border-radius: .6rem;
    background: rgba(249, 177, 21, .12);
    border: 1px solid rgba(249, 177, 21, .45);
  }
`

const METODO_LABEL = {
  efectivo: { label: 'Efectivo', icon: 'fa-money-bill-wave' },
  tarjeta: { label: 'Tarjeta', icon: 'fa-credit-card' },
  transferencia: { label: 'Transferencia', icon: 'fa-money-bill-transfer' },
  mixto: { label: 'Mixto', icon: 'fa-layer-group' },
}

/** "YYYY-MM-DD" → "03 dic 2026" (sin desfase de zona horaria). */
const formatearFecha = (fecha) => {
  if (!fecha) return '—'
  const [y, m, d] = String(fecha).split('-').map(Number)
  if (!y || !m || !d) return fecha
  return new Date(y, m - 1, d).toLocaleDateString('es-CO', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

/** Dias entre dos fechas "YYYY-MM-DD" (b - a). */
const diasEntre = (a, b) => {
  if (!a || !b) return null
  const ms = Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)
  return Number.isNaN(ms) ? null : Math.round(ms / 86400000)
}

const textoVence = (dias) => {
  if (dias === null) return ''
  if (dias < 0) return `ya vencida (hace ${Math.abs(dias)} ${Math.abs(dias) === 1 ? 'dia' : 'dias'})`
  if (dias === 0) return 'vence hoy'
  return `en ${dias} ${dias === 1 ? 'dia' : 'dias'}`
}

// eslint-disable-next-line react/prop-types
const ResumenItem = ({ icon, label, children, className = '' }) => (
  <div className={`resumen-item ${className}`}>
    <div className="resumen-icon">
      <i className={`fa-solid ${icon}`}></i>
    </div>
    <div className="overflow-hidden">
      <div className="resumen-label">{label}</div>
      <div className="resumen-valor">{children}</div>
    </div>
  </div>
)

const METODOS = [
  { value: 'efectivo', label: 'Efectivo', icon: 'fa-money-bill-wave text-success' },
  { value: 'tarjeta', label: 'Tarjeta', icon: 'fa-credit-card text-primary' },
  { value: 'transferencia', label: 'Transferencia', icon: 'fa-money-bill-transfer text-warning' },
]

let nextId = 1
const nuevaLinea = (metodo_pago) => ({ id: nextId++, metodo_pago, valor: '' })

/**
 * Modal de cobro: muestra el total, ayuda a calcular el cambio y
 * permite elegir entre cobrar sin imprimir o cobrar e imprimir.
 * Con metodo "mixto" permite repartir el total entre varios metodos de pago.
 * onConfirm(imprimir: boolean, detallePago: [{ metodo_pago, valor }] | null)
 */
export default function ModalCobroFactura({
  show,
  total,
  metodoPago,
  resumen,
  saving,
  onHide,
  onConfirm,
}) {
  ModalCobroFactura.propTypes = {
    show: PropTypes.bool,
    total: PropTypes.number,
    metodoPago: PropTypes.string,
    resumen: PropTypes.shape({
      cliente: PropTypes.string,
      estado: PropTypes.string,
      vendedor: PropTypes.string,
      caja: PropTypes.string,
      fechaVenta: PropTypes.string,
      fechaVencimiento: PropTypes.string,
      productos: PropTypes.number,
      unidades: PropTypes.number,
    }),
    saving: PropTypes.bool,
    onHide: PropTypes.func,
    onConfirm: PropTypes.func,
  }

  const esMixto = metodoPago === 'mixto'
  const [recibido, setRecibido] = useState(undefined)
  const [lineas, setLineas] = useState([])
  const inputRef = useRef(null)

  useEffect(() => {
    if (show) {
      setRecibido(undefined)
      setLineas([nuevaLinea('efectivo'), nuevaLinea('transferencia')])
      if (!esMixto) setTimeout(() => inputRef.current?.focus(), 150)
    }
  }, [show])

  // --- Pago mixto ---
  const valorLinea = (l) => Number(l.valor) || 0
  const asignado = lineas.reduce((acc, l) => acc + valorLinea(l), 0)
  const diferencia = (total || 0) - asignado
  const metodosUsados = lineas.map((l) => l.metodo_pago)
  const hayRepetidos = new Set(metodosUsados).size !== metodosUsados.length
  const todasConValor = lineas.every((l) => valorLinea(l) > 0)
  const mixtoValido =
    lineas.length >= 2 && todasConValor && !hayRepetidos && Math.abs(diferencia) <= 1

  const actualizarLinea = (id, cambios) =>
    setLineas((ls) => ls.map((l) => (l.id === id ? { ...l, ...cambios } : l)))

  const completarLinea = (id) => {
    const linea = lineas.find((l) => l.id === id)
    const resto = (total || 0) - (asignado - valorLinea(linea))
    actualizarLinea(id, { valor: String(Math.max(resto, 0)) })
  }

  const agregarLinea = () => {
    const libre = METODOS.find((m) => !metodosUsados.includes(m.value))
    setLineas((ls) => [...ls, nuevaLinea(libre?.value ?? 'efectivo')])
  }

  // --- Calculadora de cambio: en mixto se compara con la porcion en efectivo ---
  const efectivoACobrar = esMixto
    ? lineas.filter((l) => l.metodo_pago === 'efectivo').reduce((acc, l) => acc + valorLinea(l), 0)
    : total || 0
  const mostrarCambio = !esMixto || metodosUsados.includes('efectivo')
  const recibidoNum = Number(recibido) || 0
  const cambio = recibidoNum - efectivoACobrar
  const faltante = recibido !== undefined && recibido !== '' && cambio < 0

  const puedeCobrar = !saving && (!esMixto || mixtoValido)

  const confirmar = (imprimir) => {
    const detalle = esMixto
      ? lineas.map((l) => ({ metodo_pago: l.metodo_pago, valor: valorLinea(l) }))
      : null
    onConfirm(imprimir, detalle)
  }

  return (
    <Modal centered show={show} onHide={saving ? undefined : onHide} backdrop="static" size={esMixto ? 'lg' : undefined}>
      <style>{styles}</style>
      <Modal.Header closeButton={!saving}>
        <Modal.Title>
          <i className="fa-solid fa-cash-register me-2 text-success"></i>
          Cobrar Factura
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {/* Resumen de la factura */}
        {resumen && (
          <div className="cobro-resumen p-3 mb-3">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <span className="fw-semibold">
                <i className="fa-solid fa-file-invoice me-1 text-primary"></i>
                Resumen de la factura
              </span>
              <span className="small text-body-secondary">
                {resumen.productos} {resumen.productos === 1 ? 'producto' : 'productos'} ·{' '}
                {resumen.unidades} {resumen.unidades === 1 ? 'unidad' : 'unidades'}
              </span>
            </div>
            <div className="row g-3">
              <div className="col-12">
                <ResumenItem icon="fa-user" label="Cliente">
                  <span title={resumen.cliente}>{resumen.cliente}</span>
                </ResumenItem>
              </div>
              <div className="col-6">
                <ResumenItem icon="fa-flag" label="Estado">
                  <span
                    className={`badge ${
                      resumen.estado === 'Pendiente' ? 'text-bg-warning' : 'text-bg-success'
                    }`}
                  >
                    {resumen.estado ?? '—'}
                  </span>
                </ResumenItem>
              </div>
              <div className="col-6">
                <ResumenItem
                  icon={METODO_LABEL[metodoPago]?.icon ?? 'fa-wallet'}
                  label="Metodo de pago"
                >
                  {METODO_LABEL[metodoPago]?.label ?? metodoPago ?? '—'}
                </ResumenItem>
              </div>
              <div className="col-6">
                <ResumenItem icon="fa-user-tie" label="Vendedor">
                  {resumen.vendedor ?? (
                    <span className="text-body-secondary fw-normal fst-italic">Sin vendedor</span>
                  )}
                </ResumenItem>
              </div>
              <div className="col-6">
                <ResumenItem icon="fa-cash-register" label="Caja">
                  {resumen.caja ?? '—'}
                </ResumenItem>
              </div>
              <div className="col-6">
                <ResumenItem icon="fa-calendar-day" label="Fecha de venta">
                  {formatearFecha(resumen.fechaVenta)}
                </ResumenItem>
              </div>
            </div>

            {resumen.estado === 'Pendiente' && (
              <div className="cobro-vence d-flex align-items-center gap-2 p-2 mt-3 small">
                <i className="fa-solid fa-hourglass-half text-warning"></i>
                <span>
                  Fecha de vencimiento: <strong>{formatearFecha(resumen.fechaVencimiento)}</strong>
                  {resumen.fechaVencimiento && (
                    <span className="text-body-secondary">
                      {' '}
                      ({textoVence(diasEntre(resumen.fechaVenta, resumen.fechaVencimiento))})
                    </span>
                  )}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Total */}
        <div className="cobro-total text-center p-3 mb-3">
          <div className="small text-body-secondary text-uppercase fw-semibold">Total a cobrar</div>
          <div className="fw-bold text-success" style={{ fontSize: '2.2rem', lineHeight: 1.2 }}>
            {ViewDollar(total || 0)}
          </div>
          {metodoPago && !resumen && (
            <div className="small text-body-secondary text-capitalize">
              Metodo de pago: <strong>{metodoPago}</strong>
            </div>
          )}
        </div>

        {/* Detalle del pago mixto */}
        {esMixto && (
          <div className="cobro-mixto p-3 mb-3">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="fw-semibold">
                <i className="fa-solid fa-layer-group me-1 text-primary"></i>
                Detalle del pago
              </span>
              <button
                type="button"
                className="btn btn-outline-primary btn-sm"
                onClick={agregarLinea}
                disabled={saving || lineas.length >= METODOS.length}
              >
                <i className="fa-solid fa-plus me-1"></i>
                Agregar metodo
              </button>
            </div>

            {lineas.map((l) => {
              const metodo = METODOS.find((m) => m.value === l.metodo_pago)
              return (
                <div key={l.id} className="row g-2 align-items-center mb-2">
                  <div className="col-5">
                    <div className="input-group">
                      <span className="input-group-text">
                        <i className={`fa-solid ${metodo?.icon ?? ''}`}></i>
                      </span>
                      <Form.Select
                        value={l.metodo_pago}
                        onChange={(e) => actualizarLinea(l.id, { metodo_pago: e.target.value })}
                        disabled={saving}
                        aria-label="Metodo de pago"
                      >
                        {METODOS.map((m) => (
                          <option key={m.value} value={m.value}>
                            {m.label}
                          </option>
                        ))}
                      </Form.Select>
                    </div>
                  </div>
                  <div className="col-4">
                    <CurrencyInput
                      className="form-control"
                      value={l.valor}
                      placeholder="$0"
                      decimalsLimit={2}
                      prefix="$"
                      intlConfig={{ locale: 'en-US', currency: 'GBP' }}
                      onValueChange={(value) => actualizarLinea(l.id, { valor: value ?? '' })}
                      disabled={saving}
                      aria-label={`Valor ${metodo?.label ?? ''}`}
                    />
                  </div>
                  <div className="col-3 d-flex gap-1">
                    <button
                      type="button"
                      className="btn btn-outline-success btn-sm flex-grow-1"
                      title="Completar con lo que falta"
                      onClick={() => completarLinea(l.id)}
                      disabled={saving}
                    >
                      Completar
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm"
                      title="Quitar metodo"
                      onClick={() => setLineas((ls) => ls.filter((x) => x.id !== l.id))}
                      disabled={saving || lineas.length <= 2}
                    >
                      <i className="fa-solid fa-xmark"></i>
                    </button>
                  </div>
                </div>
              )
            })}

            <div className="d-flex justify-content-between align-items-center mt-2 pt-2 border-top small">
              <span>
                Asignado <strong>{ViewDollar(asignado)}</strong> de {ViewDollar(total || 0)}
              </span>
              {Math.abs(diferencia) <= 1 ? (
                <span className="text-success fw-semibold">
                  <i className="fa-solid fa-circle-check me-1"></i>
                  Completo
                </span>
              ) : diferencia > 0 ? (
                <span className="text-danger fw-semibold">Faltan {ViewDollar(diferencia)}</span>
              ) : (
                <span className="text-danger fw-semibold">Sobran {ViewDollar(Math.abs(diferencia))}</span>
              )}
            </div>
            {hayRepetidos && (
              <div className="small text-danger mt-1">No repitas el mismo metodo de pago.</div>
            )}
            {!todasConValor && (
              <div className="small text-body-secondary mt-1">
                Cada metodo debe tener un valor mayor a 0.
              </div>
            )}
          </div>
        )}

        {/* Calculadora de cambio */}
        {mostrarCambio && (
          <div className="row g-3 mb-4">
            <div className="col-6">
              <label htmlFor="efectivo_recibido" className="form-label small fw-semibold">
                <i className="fa-solid fa-money-bill-wave me-1 text-success"></i>
                Efectivo recibido
                {esMixto && (
                  <span className="text-body-secondary fw-normal">
                    {' '}
                    (de {ViewDollar(efectivoACobrar)})
                  </span>
                )}
              </label>
              <CurrencyInput
                ref={inputRef}
                id="efectivo_recibido"
                className="form-control form-control-lg"
                value={recibido}
                placeholder="$0"
                decimalsLimit={2}
                prefix="$"
                intlConfig={{ locale: 'en-US', currency: 'GBP' }}
                onValueChange={(value) => setRecibido(value)}
                disabled={saving}
              />
            </div>
            <div className="col-6">
              <label htmlFor="cambio" className="form-label small fw-semibold">
                <i className="fa-solid fa-coins me-1 text-warning"></i>
                Cambio a devolver
              </label>
              <input
                id="cambio"
                className={`form-control form-control-lg fw-bold ${
                  faltante ? 'text-danger border-danger' : 'text-success'
                }`}
                value={recibido ? ViewDollar(Math.max(cambio, 0)) : ''}
                placeholder="$0"
                readOnly
              />
              {faltante && (
                <div className="small text-danger mt-1">
                  Faltan {ViewDollar(Math.abs(cambio))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Opciones de cobro */}
        <div className="row g-3">
          <div className="col-6">
            <button
              type="button"
              className="cobro-option sin-imprimir text-center"
              disabled={!puedeCobrar}
              onClick={() => confirmar(false)}
            >
              <div className="cobro-icon" style={{ background: '#2eb85c' }}>
                {saving ? <Spinner size="sm" /> : <i className="fa-solid fa-hand-holding-dollar"></i>}
              </div>
              <div className="fw-bold">Cobrar</div>
              <div className="small text-body-secondary">sin imprimir</div>
            </button>
          </div>
          <div className="col-6">
            <button
              type="button"
              className="cobro-option con-imprimir text-center"
              disabled={!puedeCobrar}
              onClick={() => confirmar(true)}
            >
              <div className="cobro-icon" style={{ background: '#3399ff' }}>
                {saving ? <Spinner size="sm" /> : <i className="fa-solid fa-print"></i>}
              </div>
              <div className="fw-bold">Cobrar e imprimir</div>
              <div className="small text-body-secondary">abre el ticket</div>
            </button>
          </div>
        </div>
        {esMixto && !mixtoValido && (
          <div className="small text-body-secondary text-center mt-2">
            Completa el detalle del pago para poder cobrar.
          </div>
        )}
      </Modal.Body>
    </Modal>
  )
}
