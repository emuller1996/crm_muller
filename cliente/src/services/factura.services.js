/* eslint-disable prettier/prettier */
import axios from 'axios'

export const postCreateFacturaService = (token, data) => {
  return axios.post('/factura', data, { headers: { 'access-token': token } })
}

export const getAllFacturaService = (token, signal) => {
  return axios.get('/factura', { signal: signal, headers: { 'access-token': token } })
}

export const getAllFacturaPerDayService = (token, signal,date) => {
  return axios.get(`/factura/per_day/${date}`, { signal: signal, headers: { 'access-token': token } })
}

export const putUpdateFacturaService = (token, id, data) => {
  return axios.put(`/factura/${id}`, data, { headers: { 'access-token': token } })
}

export const postCreatePagoFacturaService = (token, data, id) => {
  return axios.post(`/factura/${id}/pagos`, data, { headers: { 'access-token': token } })
}

export const getAllPagosByFacturaService = (token, signal,id) => {
  return axios.get(`/factura/${id}/pagos`, { signal: signal, headers: { 'access-token': token } })
}

export const patchAnularFacturaService = (token, id) => {
  return axios.patch(`/factura/${id}/anular`, {}, { headers: { 'access-token': token } })
}

export const getFacturasPaginationService = async (token, params) => {
  const searchs = new URLSearchParams()
  Object.entries(params || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchs.append(key, value)
    }
  })
  return await axios.get(`/factura/pagination?${searchs.toString()}`, {
    headers: { 'access-token': token },
  })
}

// Asigna / cambia / quita (vendedorId = null) el vendedor de una factura
export const patchVendedorFacturaService = (token, id, vendedorId) => {
  return axios.patch(
    `/factura/${id}/vendedor`,
    { vendedor_id: vendedorId ?? null },
    { headers: { 'access-token': token } },
  )
}
