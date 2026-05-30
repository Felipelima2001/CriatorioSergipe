import api from './api';
import { Ave, GenealogyNode } from '../types';

export interface CountsDto {
  total: number;
  machos: number;
  femeas: number;
}

export function fetchAves(search?: string) {
  return api.get<Ave[]>('/aves', {
    params: { search }
  });
}

export function fetchCounts() {
  return api.get<CountsDto>('/aves/counts');
}

export function fetchLatest() {
  return api.get<Ave[]>('/aves/latest');
}

export function createAve(ave: Partial<Ave>) {
  return api.post<Ave>('/aves', ave);
}

export function updateAve(id: number, ave: Partial<Ave>) {
  return api.put<Ave>(`/aves/${id}`, ave);
}

export function deleteAve(id: number) {
  return api.delete(`/aves/${id}`);
}

export function fetchGenealogy(id: number) {
  return api.get<GenealogyNode>(`/aves/genealogia/${id}`);
}