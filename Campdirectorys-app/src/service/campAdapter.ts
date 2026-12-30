import type { AccommodationOption, CampPlace, ReviewItem } from '../data/campData';

export interface ApiCampPhoto {
  id: number;
  camp_id: number;
  image_url: string;
  sort_order?: number;
}

export interface ApiCampAccommodation {
  id: number;
  camp_id: number;
  name: string;
  note?: string | null;
}

export interface ApiReviewUser {
  id: number;
  name?: string;
  username?: string;
  avatar?: string | null;
}

export interface ApiReview {
  id: number | string;
  user_id?: number;
  camp_id?: number;
  rating: number;
  comment?: string;
  text?: string;
  created_at?: string;
  user?: ApiReviewUser;
}

export interface ApiCamp {
  id: number;
  name: string;
  slug?: string;
  category: string;
  location: string;
  latitude?: number | string | null;
  longitude?: number | string | null;
  price_per_night?: number;
  price?: number;
  description?: string;
  facilities?:
    | string[]
    | {
        basic?: string[];
        extra?: string[];
      }
    | null;
  image_url?: string | null;
  image?: string | null;
  rating_avg?: number | string | null;
  rating?: number | null;
  photos?: ApiCampPhoto[];
  accommodations?: ApiCampAccommodation[];
  reviews?: ApiReview[];
}

function normalizeImageUrl(rawUrl?: string | null): string {
  if (!rawUrl) return '/camp-mountain1.png';
  if (rawUrl.startsWith('http://') || rawUrl.startsWith('https://')) {
    return rawUrl;
  }
  return rawUrl.startsWith('/') ? rawUrl : `/${rawUrl}`;
}

function normalizeCategory(rawCategory?: string): CampPlace['category'] {
  switch (rawCategory?.toLowerCase()) {
    case 'mountain':
    case 'gunung':
      return 'Gunung';
    case 'forest':
    case 'hutan':
      return 'Hutan';
    case 'beach':
    case 'pantai':
      return 'Pantai';
    default:
      return 'Gunung';
  }
}

function normalizeFacilities(facilities: ApiCamp['facilities']): {
  basic: string[];
  extra: string[];
} {
  if (!facilities) {
    return { basic: [], extra: [] };
  }

  if (Array.isArray(facilities)) {
    return { basic: facilities, extra: [] };
  }

  return {
    basic: Array.isArray(facilities.basic) ? facilities.basic : [],
    extra: Array.isArray(facilities.extra) ? facilities.extra : [],
  };
}

function normalizeReviews(reviews?: ApiReview[]): ReviewItem[] {
  if (!Array.isArray(reviews)) return [];

  return reviews.map((rev) => ({
    id: String(rev.id),
    name: rev.user?.name || rev.user?.username || 'Pengguna',
    rating: Number(rev.rating) || 0,
    text: rev.comment ?? rev.text ?? '',
    date: rev.created_at ? new Date(rev.created_at).toLocaleDateString('id-ID') : undefined,
  }));
}

function normalizeAccommodations(
  accommodations?: ApiCampAccommodation[]
): AccommodationOption[] {
  if (!Array.isArray(accommodations)) return [];

  return accommodations.map((acc) => ({
    id: String(acc.id),
    name: acc.name,
    note: acc.note ?? undefined,
  }));
}

export function mapApiCampToPlace(camp: ApiCamp): CampPlace {
  const lat = Number(camp.latitude ?? 0);
  const lng = Number(camp.longitude ?? 0);
  const facilities = normalizeFacilities(camp.facilities);
  const primaryImage = normalizeImageUrl(camp.image_url ?? camp.image);
  const galleryFromApi = Array.isArray(camp.photos)
    ? camp.photos.map((p) => normalizeImageUrl(p.image_url))
    : [];

  return {
    id: camp.id,
    name: camp.name,
    category: normalizeCategory(camp.category),
    image: primaryImage,
    rating: Number(camp.rating_avg ?? camp.rating ?? 0),
    location: camp.location,
    price: Number(camp.price_per_night ?? camp.price ?? 0),
    position: [lat, lng],
    gallerys: galleryFromApi.length > 0 ? galleryFromApi : [primaryImage],
    description: camp.description ?? '',
    facilitiesBasic: facilities.basic,
    facilitiesExtra: facilities.extra,
    accommodations: normalizeAccommodations(camp.accommodations),
    reviews: normalizeReviews(camp.reviews),
  };
}