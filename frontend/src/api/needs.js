import client from './client';

export const getNeedsRequest = (params) => client.get('/needs', { params });
export const createNeedRequest = (data) => client.post('/needs', data);
export const approveNeedRequest = (id) => client.patch(`/needs/${id}/approve`);
export const rejectNeedRequest = (id) => client.patch(`/needs/${id}/reject`);
