/* eslint-disable prettier/prettier */
import React from 'react'
import PropTypes from 'prop-types'
import { Button, OverlayTrigger, Tooltip } from 'react-bootstrap'

export default function IconButton({ icon, title, variant = 'outline-secondary', onClick, disabled }) {
  return (
    <OverlayTrigger placement="top" overlay={<Tooltip>{title}</Tooltip>}>
      <span className="d-inline-block">
        <Button
          type="button"
          size="sm"
          variant={variant}
          onClick={onClick}
          disabled={disabled}
          aria-label={title}
        >
          <i className={`fa-solid ${icon}`}></i>
        </Button>
      </span>
    </OverlayTrigger>
  )
}

IconButton.propTypes = {
  icon: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  variant: PropTypes.string,
  onClick: PropTypes.func,
  disabled: PropTypes.bool,
}
