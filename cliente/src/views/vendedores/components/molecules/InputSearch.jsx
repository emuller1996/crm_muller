/* eslint-disable prettier/prettier */
import React, { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'

/**
 * Buscador con debounce: escribe libre y avisa onSearch(valor) cuando el
 * usuario deja de teclear `delay` ms. Enter busca de inmediato.
 */
export default function InputSearch({ value = '', onSearch, placeholder = 'Buscar...', delay = 400 }) {
  const [texto, setTexto] = useState(value)
  const onSearchRef = useRef(onSearch)
  onSearchRef.current = onSearch

  // Si el valor externo cambia (p. ej. "Limpiar filtros"), sincroniza el input
  useEffect(() => {
    setTexto(value)
  }, [value])

  useEffect(() => {
    if (texto === value) return undefined
    const t = setTimeout(() => onSearchRef.current?.(texto.trim()), delay)
    return () => clearTimeout(t)
  }, [texto, value, delay])

  return (
    <div className="input-group">
      <span className="input-group-text">
        <i className="fa-solid fa-magnifying-glass"></i>
      </span>
      <input
        type="search"
        className="form-control"
        placeholder={placeholder}
        aria-label={placeholder}
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') onSearchRef.current?.(texto.trim())
          if (e.key === 'Escape') setTexto('')
        }}
      />
      {texto && (
        <button
          type="button"
          className="btn btn-outline-secondary"
          aria-label="Limpiar busqueda"
          onClick={() => setTexto('')}
        >
          <i className="fa-solid fa-xmark"></i>
        </button>
      )}
    </div>
  )
}

InputSearch.propTypes = {
  value: PropTypes.string,
  onSearch: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  delay: PropTypes.number,
}
