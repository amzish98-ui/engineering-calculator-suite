import { apiPost } from './client'

export const calculateGearRatio = (payload) => apiPost('/gear-ratio/calculate', payload)
