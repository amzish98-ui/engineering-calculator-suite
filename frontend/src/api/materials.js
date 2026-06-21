import { apiGet } from './client'

export const listMaterials = () => apiGet('/materials')
export const getMaterial = (name) => apiGet(`/materials/${encodeURIComponent(name)}`)
