import { apiPost } from './client'

export const calculateShaftDesign = (payload) => apiPost('/shaft-design/calculate', payload)
