import axios from 'axios';
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });
export async function listBonds(){ return (await api.get('/bonds')).data; }
export async function listCoupons(bondId:string){ return (await api.get(`/coupons/${bondId}`)).data; }
export async function createBond(payload:any){ return (await api.post('/bonds', payload)).data; }
export async function ingestObservations(rows:any[]){ return (await api.post('/webhook/observations', rows, { headers:{'x-api-key':'dev'} })).data; }
