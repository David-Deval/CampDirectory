import api from './api';
import { mapApiCampToPlace, type ApiCamp } from './campAdapter';
import type { CampPlace } from '../data/campData';

interface SavedResponseItem {
  camp_id?: number;
  camp?: ApiCamp;
  id?: number;
}

function extractSavedPayload(payload: unknown): unknown[] {
  if (Array.isArray(payload)) return payload;
  if (payload && typeof payload === 'object' && 'data' in payload) {
    const inner = (payload as { data?: unknown }).data;
    if (Array.isArray(inner)) return inner;
  }
  return [];
}

export async function fetchSavedCamps(): Promise<{
  camps: CampPlace[];
  savedIds: number[];
}> {
  const response = await api.get('/saved-camps');
  const rawList = extractSavedPayload(response.data) as SavedResponseItem[];

  const savedIds: number[] = [];
  const camps: CampPlace[] = [];

  for (const item of rawList) {
    if (item.camp) {
      const mapped = mapApiCampToPlace(item.camp);
      camps.push(mapped);
      savedIds.push(mapped.id);
    } else if (typeof item.camp_id === 'number') {
      savedIds.push(item.camp_id);
    } else if (typeof item.id === 'number') {
      savedIds.push(item.id);
    }
  }

  return { camps, savedIds };
}

export async function toggleSavedCamp(campId: number): Promise<{
  saved: boolean;
}> {
  const response = await api.post('/saved-camps/toggle', { camp_id: campId });
  const data = response.data?.data ?? response.data;

  if (typeof data?.saved === 'boolean') {
    return { saved: data.saved };
  }
  if (typeof data?.is_saved === 'boolean') {
    return { saved: data.is_saved };
  }
  if (typeof response.data?.message === 'string') {
    const msg = response.data.message.toLowerCase();
    return { saved: !msg.includes('hapus') && !msg.includes('removed') };
  }

  return { saved: true };
}