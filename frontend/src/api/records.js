import API from './axios';

export const getRecords = (params) => API.get('/records', { params });
export const getRecord = (id) => API.get('/records/' + id);
export const createRecord = (data) => API.post('/records', data);
export const updateRecord = (id, data) => API.put('/records/' + id, data);
export const deleteRecord = (id) => API.delete('/records/' + id);
