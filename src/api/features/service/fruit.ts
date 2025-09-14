import { api } from '../..';

export const getFruit = () => api.get('/products');

export const createFruit = (body: any) => api.post('/products', body);

export const deleteFruit = (id: string) => api.delete(`/products/${id}`);

export const updateFruit = ({ body, id }: { body: any; id: string }) =>
  api.put(`/products/${id}`, body);
