import client from './client';

export const getListsRequest = () => client.get('/lists');
export const createListRequest = (data) => client.post('/lists', data);
export const addProductRequest = (listId, data) => client.post(`/lists/${listId}/products`, data);
export const toggleProductRequest = (listId, productId) =>
  client.patch(`/lists/${listId}/products/${productId}/toggle`);
