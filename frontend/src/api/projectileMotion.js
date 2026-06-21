import { apiPost } from './client'

export const calculateProjectileMotion = (payload) => apiPost('/projectile-motion/calculate', payload)
