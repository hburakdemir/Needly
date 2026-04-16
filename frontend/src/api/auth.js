import client from './client';

export const loginRequest = (data) => client.post('/auth/login', data);
