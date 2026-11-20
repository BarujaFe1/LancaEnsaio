// mobile/src/api.ts
import axios from 'axios';

const DEFAULT_GAS_URL =
  'https://script.google.com/macros/s/AKfycbztvsKDAgCyppZXdFCSCZdkJM1glJ9wTENXMfIU70sk4aVKPKiC6oZFj7r3T6bjrsdP/exec';
const BASE_URL = (process.env.EXPO_PUBLIC_API_URL || DEFAULT_GAS_URL).trim();

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
});
