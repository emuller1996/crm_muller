/* eslint-disable prettier/prettier */
import React from 'react'
import PropTypes from 'prop-types'

export default function EmptyState({ icon = 'fa-inbox', title, description, action }) {
  return (
    <div className="text-center py-5 px-3 border rounded-3 bg-body-tertiary">
      <i className={`fa-solid ${icon} fa-2x text-body-secondary mb-3`}></i>
      <h6 className="fw-bold mb-1">{title}</h6>
      {description && <p className="text-body-secondary small mb-3">{description}</p>}
      {action}
    </div>
  )
}

EmptyState.propTypes = {
  icon: PropTypes.string,
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  action: PropTypes.node,
}
