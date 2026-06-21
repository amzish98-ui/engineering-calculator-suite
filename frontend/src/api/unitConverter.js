import { apiGet, apiPost } from './client'

export const getUnits = () => apiGet('/unit-converter/units')
export const convertUnits = (payload) => apiPost('/unit-converter/convert', payload)
