/* eslint-disable prettier/prettier */
// Crea el adaptador REST con el token de la sesion (composicion de dependencias).
import { useContext, useMemo } from 'react'
import AuthContext from '../../../context/AuthContext'
import { createVendedorApiRepository } from './vendedorApiRepository'

export const useVendedorApiRepository = () => {
  const { Token } = useContext(AuthContext)
  return useMemo(() => createVendedorApiRepository(Token), [Token])
}
