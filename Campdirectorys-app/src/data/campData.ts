export interface AccommodationOption {
  id: string;
  name: string;
  note?: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  rating: number;
  text: string;
  date?: string;
}

export interface CampPlace {
  id: number;
  name: string;
  category: 'Gunung' | 'Hutan' | 'Pantai';
  image: string;
  rating: number;
  location: string;
  price: number;
  position: [number, number];
  // --- Tambahan properti opsional untuk Halaman Detail ---
  gallerys?: string[];
  description?: string;
  facilitiesBasic?: string[];
  facilitiesExtra?: string[];
  accommodations?: AccommodationOption[];
  // Review Per Camp Detail
  reviews?: ReviewItem[];
}