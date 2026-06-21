import { apiPost } from './client'

export const calculateStressStrain = (payload) => apiPost('/stress-strain/calculate', payload)
