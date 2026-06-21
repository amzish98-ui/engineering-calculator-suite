import { apiGet } from './client'

export const listConstants = () => apiGet('/constants')
