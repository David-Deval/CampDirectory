import api from './api';

export interface CreateBookingPayload {
  camp_id?: number;
  accommodation_id?: string;
  check_in: string;
  check_out: string;
  guest_count: number;
  total_price: number;
}

export interface BookingResult {
  bookingCode: string;
  raw?: unknown;
}

export async function createBooking(
  payload: CreateBookingPayload
): Promise<BookingResult> {
  const response = await api.post('/bookings', {
    camp_id: payload.camp_id,
    accommodation_id: payload.accommodation_id,
    check_in_date: payload.check_in,
    check_out_date: payload.check_out,
    number_of_guests: payload.guest_count,
    total_price: payload.total_price,
  });

  const data = response.data?.data ?? response.data;

  const bookingCode =
    data?.booking_code ||
    data?.code ||
    (data?.id ? `CAMP-${data.id}` : `CAMP-${Math.floor(100000 + Math.random() * 900000)}`);

  return { bookingCode, raw: data };
}