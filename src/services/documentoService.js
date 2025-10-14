import axios from 'axios';

const API_URL = 'https://localhost:7079/api/DocumentosReferenciales';

export const getDocumentosReferenciales = () => axios.get(API_URL);
export const getDocumentoReferencial = (id) => axios.get(`${API_URL}/${id}`);
export const createDocumentoReferencial = (data) => axios.post(API_URL, data);
export const updateDocumentoReferencial = (id, data) => axios.put(`${API_URL}/${id}`, data);
export const deleteDocumentoReferencial = (id) => axios.delete(`${API_URL}/${id}`);
