import axios from 'axios'

import { BASE_URL } from '@/configs/urls'

export const apiService = axios.create({ baseURL: BASE_URL })
