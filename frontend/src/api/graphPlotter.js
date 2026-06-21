import { apiPost } from './client'

export const evaluateExpression = (payload) => apiPost('/graph-plotter/evaluate', payload)
