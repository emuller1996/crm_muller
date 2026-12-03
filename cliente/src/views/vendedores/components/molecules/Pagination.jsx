/* eslint-disable prettier/prettier */
import React from 'react'
import PropTypes from 'prop-types'
import { Pagination as BsPagination, Form } from 'react-bootstrap'

/** Numeros a mostrar: 1 … 4 5 [6] 7 8 … 20 */
const rangoPaginas = (actual, total, vecinos = 1) => {
  const paginas = new Set([1, total])
  for (let p = actual - vecinos; p <= actual + vecinos; p++) {
    if (p > 1 && p < total) paginas.add(p)
  }
  const ordenadas = [...paginas].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b)
  const resultado = []
  ordenadas.forEach((p, i) => {
    if (i > 0 && p - ordenadas[i - 1] > 1) resultado.push(`gap-${p}`)
    resultado.push(p)
  })
  return resultado
}

export default function Pagination({
  page,
  totalPages,
  total,
  perPage,
  onPageChange,
  onPerPageChange,
  perPageOptions = [12, 24, 48],
  disabled,
}) {
  const desde = total === 0 ? 0 : (page - 1) * perPage + 1
  const hasta = Math.min(page * perPage, total)
  const ir = (p) => !disabled && p >= 1 && p <= totalPages && p !== page && onPageChange(p)

  return (
    <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
      <div className="d-flex align-items-center gap-2 small text-body-secondary">
        <span>
          Mostrando <strong>{desde}</strong>–<strong>{hasta}</strong> de <strong>{total}</strong>
        </span>
        {onPerPageChange && (
          <Form.Select
            size="sm"
            style={{ width: 'auto' }}
            aria-label="Elementos por pagina"
            value={perPage}
            disabled={disabled}
            onChange={(e) => onPerPageChange(Number(e.target.value))}
          >
            {perPageOptions.map((n) => (
              <option key={n} value={n}>
                {n} por pagina
              </option>
            ))}
          </Form.Select>
        )}
      </div>

      {totalPages > 1 && (
        <BsPagination size="sm" className="mb-0">
          <BsPagination.Prev disabled={disabled || page <= 1} onClick={() => ir(page - 1)} />
          {rangoPaginas(page, totalPages).map((p) =>
            typeof p === 'string' ? (
              <BsPagination.Ellipsis key={p} disabled />
            ) : (
              <BsPagination.Item key={p} active={p === page} disabled={disabled} onClick={() => ir(p)}>
                {p}
              </BsPagination.Item>
            ),
          )}
          <BsPagination.Next disabled={disabled || page >= totalPages} onClick={() => ir(page + 1)} />
        </BsPagination>
      )}
    </div>
  )
}

Pagination.propTypes = {
  page: PropTypes.number.isRequired,
  totalPages: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
  perPage: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
  onPerPageChange: PropTypes.func,
  perPageOptions: PropTypes.arrayOf(PropTypes.number),
  disabled: PropTypes.bool,
}
