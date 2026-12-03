/* eslint-disable prettier/prettier */
import React from 'react'
import PropTypes from 'prop-types'
import { Form, InputGroup } from 'react-bootstrap'

/** Select de filtro con icono y opcion "Todos". */
export default function SelectFiltro({ icon, label, value, options, onChange }) {
  return (
    <InputGroup>
      <InputGroup.Text title={label}>
        <i className={`fa-solid ${icon}`}></i>
      </InputGroup.Text>
      <Form.Select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">{label}: Todos</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </Form.Select>
    </InputGroup>
  )
}

SelectFiltro.propTypes = {
  icon: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.string,
  options: PropTypes.arrayOf(
    PropTypes.shape({ value: PropTypes.string, label: PropTypes.string }),
  ).isRequired,
  onChange: PropTypes.func.isRequired,
}
