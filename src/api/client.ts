import axios from 'axios';
import {MBTA_BASE_URL, REQUEST_TIMEOUT_MS} from '../constants/api';

export const apiClient = axios.create({
  baseURL: MBTA_BASE_URL,
  timeout: REQUEST_TIMEOUT_MS,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});
