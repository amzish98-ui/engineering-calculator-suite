import { apiPost } from './client'

export const solveIdealGas = (payload) => apiPost('/thermodynamics/ideal-gas', payload)
export const calculateHeatTransfer = (payload) => apiPost('/thermodynamics/heat-transfer', payload)
