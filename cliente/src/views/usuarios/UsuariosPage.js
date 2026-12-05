import React, { useEffect, useState } from 'react'
import { Button, ButtonGroup, Modal } from 'react-bootstrap'
import FormUsuarios from './components/FormUsuarios'
import { useUsuarios } from '../../hooks/useUsuarios'
import DataTable from 'react-data-table-component'
import { paginationComponentOptions } from '../../utils/optionsConfig'
import FormChangePassword from './components/FormChangePassword'
import { Link } from 'react-router-dom'

const UsuariosPage = () => {
  const [show, setShow] = useState(false)
  const [Draw, setDraw] = useState(1)
  const [showPass, setShowPass] = useState({ show: false, data: null })
  const [UserSelect, setUserSelect] = useState(null)

  const handleClose = () => setShow(false)
  const handleShow = () => setShow(true)

  const { getAlUsuarios, data: ListUsuaios, loading, abortController } = useUsuarios()

  useEffect(() => {
    getAlUsuarios()
    return () => {
      abortController.abort()
    }
  }, [Draw])
  return (
    <div>
      <div style={{ display: 'flex', gap: '0.5em', justifyContent: 'space-between' }}>
        <Button
          variant="primary"
          onClick={() => {
            handleShow()
            setUserSelect(null)
          }}
        >
          Crear Usuarios
        </Button>

        <Link to={`roles`}>
          <Button variant="secondary">Roles</Button>
        </Link>
      </div>
      <div className="rounded overflow-hidden border border-ligth shadow-sm mt-3">
        <DataTable
          className="MyDataTableEvent"
          striped
          columns={[
            {
              name: 'Id',
              cell: (row) => {
                return (
                  <ButtonGroup size="sm">
                    <Button
                      onClick={() => {
                        setUserSelect(row)
                        handleShow()
                      }}
                      title="Cambiar Contraseña"
                      variant="secondary"
                    >
                      <i className="fa-regular fa-pen-to-square"></i>
                    </Button>
                    <Button
                      onClick={() => {
                        setShowPass({ show: true, data: row })
                      }}
                      title="Cambiar Contraseña"
                      variant="info"
                    >
                      <i className="fa-solid fa-key text-white"></i>
                    </Button>
                  </ButtonGroup>
                )
              },
              width: '100px',
            },
            { name: 'Id', selector: (row) => row._id, width: '100px' },
            { name: 'Nombre', selector: (row) => row?.name ?? '', width: '200px' },
            { name: 'Correo', selector: (row) => row?.email ?? '', width: '200px' },
            {
              name: 'Rol',
              selector: (row) => row?.role?.name ?? '',
              width: '150px',
              cell: (row) => {
                return (
                  <div style={{ display: 'inline-block' }}>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'linear-gradient(135deg, #e8f0fe 0%, #d2e3fc 100%)',
                        color: '#1a3a6b',
                        fontFamily:
                          "'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, sans-serif",
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        letterSpacing: '0.02em',
                        padding: '0.5em 1.1em',
                        borderRadius: '999px',
                        border: '1px solid #b6cff5',
                        boxShadow:
                          '0 2px 6px rgba(26, 58, 107, 0.12), 0 1px 2px rgba(26, 58, 107, 0.08)',
                        textShadow: '0 1px 0 rgba(255, 255, 255, 0.6)',
                        whiteSpace: 'nowrap',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {row?.role?.name ?? ''}
                    </div>
                  </div>
                )
              },
            },
            { name: '', selector: (row) => row?.city ?? '' },
          ]}
          data={ListUsuaios ?? []}
          pagination
          progressPending={loading}
          progressComponent={
            <div className="d-flex justify-content-center my-5">
              <div
                className="spinner-border text-primary"
                style={{ width: '3em', height: '3em' }}
                role="status"
              >
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          }
          paginationComponentOptions={paginationComponentOptions}
          noDataComponent="No hay datos para mostrar"
        />
      </div>

      <Modal backdrop={'static'} size="lg" centered show={show} onHide={handleClose}>
        <Modal.Body>
          <FormUsuarios
            onHide={handleClose}
            allUser={() => {
              setDraw((status) => ++status)
            }}
            user={UserSelect}
          />
        </Modal.Body>
      </Modal>

      <Modal
        size="sm"
        centered
        show={showPass.show}
        onHide={() => {
          setShowPass({ show: false, data: null })
        }}
      >
        <Modal.Header closeButton style={{ backgroundColor: '#11640079' }}>
          Cambiar Contraseña
        </Modal.Header>
        <Modal.Body>
          <FormChangePassword
            dataUser={showPass.data}
            allUser={() => {
              setDraw((status) => ++status)
              setShowPass({ show: false, data: null })
            }}
          />
        </Modal.Body>
      </Modal>
    </div>
  )
}

export default UsuariosPage
