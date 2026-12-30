import api from './api';
import { mapApiCampToPlace, type ApiCamp } from './campAdapter';
import type { CampPlace } from '../data/campData';

interface ApiListResponse<T> {
  success?: boolean;
  message?: string;
  data?: T;
}

function extractCampList(payload: unknown): ApiCamp[] {
  if (Array.isArray(payload)) return payload as ApiCamp[];
  if (payload && typeof payload === 'object' && 'data' in payload) {
    const inner = (payload as ApiListResponse<unknown>).data;
    if (Array.isArray(inner)) return inner as ApiCamp[];
  }
  return [];
}

function extractCampItem(payload: unknown): ApiCamp | null {
  if (payload && typeof payload === 'object' && 'data' in payload) {
    const inner = (payload as ApiListResponse<unknown>).data;
    if (inner && typeof inner === 'object' && !Array.isArray(inner)) {
      return inner as ApiCamp;
    }
  }
  if (payload && typeof payload === 'object') {
    return payload as ApiCamp;
  }
  return null;
}

export async function fetchCamps(): Promise<CampPlace[]> {
  const response = await api.get('/camps');
  const rawCamps = extractCampList(response.data);
  return rawCamps.map(mapApiCampToPlace);
}

export async function fetchCampById(id: number | string): Promise<CampPlace | null> {
  const response = await api.get(`/camps/${id}`);
  const rawCamp = extractCampItem(response.data);
  return rawCamp ? mapApiCampToPlace(rawCamp) : null;
}