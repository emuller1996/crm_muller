/* eslint-disable prettier/prettier */
import React, { useEffect, useMemo, useState } from 'react'
import PropTypes from 'prop-types'
import Select from 'react-select'
import { useVendedorApiRepository } from '../../infrastructure/useVendedorApiRepository'
import { tipoLabel } from '../../domain/vendedor'
import { stylesSelect, themeSelect } from '../../../../utils/optionsConfig'

/**
 * Selector (no asincrono) de vendedores activos. Carga la lista una vez y
 * filtra en el navegador. Opcional: se puede limpiar.
 * value: id del vendedor | null. onChange(id | null, vendedor | null)
 */
export default function SelectVendedor({ value, onChange, inputId = 'vendedor_id', isDisabled }) {
  const repository = useVendedorApiRepository()
  const [vendedores, setVendedores] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let activo = true
    setLoading(true)
    repository
      .listarActivos()
      .then((lista) => {
        if (!activo) return
        setVendedores(lista)
        setError(null)
      })
      .catch((err) => {
        if (activo) setError(err)
      })
      .finally(() => {
        if (activo) setLoading(false)
      })
    return () => {
      activo = false
    }
  }, [repository])

  const options = useMemo(
    () =>
      vendedores.map((v) => ({ value: v.id, label: v.nombre, tipo: v.tipo, vendedor: v })),
    [vendedores],
  )

  const selected = options.find((o) => o.value === value) ?? null

  return (
    <>
      <Select
        inputId={inputId}
        isClearable
        isLoading={loading}
        isDisabled={isDisabled}
        options={options}
        value={selected}
        onChange={(opt) => onChange(opt?.value ?? null, opt?.vendedor ?? null)}
        placeholder={loading ? 'Cargando vendedores...' : 'Sin vendedor (opcional)'}
        noOptionsMessage={() => (error ? 'No se pudieron cargar' : 'No hay vendedores activos')}
        formatOptionLabel={(opt, { context }) =>
          context === 'menu' ? (
            <div className="d-flex justify-content-between align-items-center gap-2">
              <span>{opt.label}</span>
              <small className="text-body-secondary">{tipoLabel(opt.tipo)}</small>
            </div>
          ) : (
            opt.label
          )
        }
        styles={stylesSelect}
        theme={themeSelect}
      />
      {error && (
        <small className="text-danger d-block mt-1">
          <i className="fa-solid fa-triangle-exclamation me-1"></i>
          {error.message}
        </small>
      )}
    </>
  )
}

SelectVendedor.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  inputId: PropTypes.string,
  isDisabled: PropTypes.bool,
}
