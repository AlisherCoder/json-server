import { api } from '../..';

export const getRegions = () => api.get('/region');

export const createRegion = (body: any) => api.post('/region', body);

export const deleteRegion = (id: any) => api.delete(`/region/${id}`);

export const updateRegion = ({ id, body }: { id: string; body: any }) =>
  api.put(`/region/${id}`, body);
