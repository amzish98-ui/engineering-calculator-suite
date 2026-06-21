import { apiPostBlob } from './client'

export const generateReport = (payload) => apiPostBlob('/reports/generate', payload)
