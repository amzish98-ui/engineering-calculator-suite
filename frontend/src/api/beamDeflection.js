import { apiPost } from './client'

export const calculateBeamDeflection = (payload) => apiPost('/beam-deflection/calculate', payload)
