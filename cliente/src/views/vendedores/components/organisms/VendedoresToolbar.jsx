/* eslint-disable prettier/prettier */
import React from 'react'
import PropTypes from 'prop-types'
import { Button } from 'react-bootstrap'
import InputSearch from '../molecules/InputSearch'
import SelectFiltro from '../molecules/SelectFiltro'
import { ESTADO_OPTIONS, TIPO_OPTIONS } from '../../domain/vendedor'

export default function VendedoresToolbar({ filtros, hayFiltros, onFiltro, onLimpiar }) {
  return (
    <div className="row g-2 align-items-center">
      <div className="col-12 col-lg-5">
        <InputSearch
          value={filtros.search}
          onSearch={(v) => onFiltro('search', v)}
          placeholder="Buscar por nombre o descripcion"
        />
      </div>
      <div className="col-6 col-lg-3">
        <SelectFiltro
          icon="fa-id-badge"
          label="Tipo"
          value={filtros.tipo}
          options={TIPO_OPTIONS}
          onChange={(v) => onFiltro('tipo', v)}
        />
      </div>
      <div className="col-6 col-lg-3">
        <SelectFiltro
          icon="fa-toggle-on"
          label="Estado"
          value={filtros.estado}
          options={ESTADO_OPTIONS}
          onChange={(v) => onFiltro('estado', v)}
        />
      </div>
      <div className="col-12 col-lg-1 d-grid">
        <Button
          variant="outline-secondary"
          disabled={!hayFiltros}
          onClick={onLimpiar}
          title="Limpiar filtros"
          aria-label="Limpiar filtros"
        >
          <i className="fa-solid fa-filter-circle-xmark"></i>
        </Button>
      </div>
    </div>
  )
}

VendedoresToolbar.propTypes = {
  filtros: PropTypes.shape({
    search: PropTypes.string,
    tipo: PropTypes.string,
    estado: PropTypes.string,
  }).isRequired,
  hayFiltros: PropTypes.bool,
  onFiltro: PropTypes.func.isRequired,
  onLimpiar: PropTypes.func.isRequired,
}
