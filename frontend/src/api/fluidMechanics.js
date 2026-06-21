import { apiPost } from './client'

export const calculateReynolds = (payload) => apiPost('/fluid-mechanics/reynolds', payload)
export const solveBernoulli = (payload) => apiPost('/fluid-mechanics/bernoulli', payload)
