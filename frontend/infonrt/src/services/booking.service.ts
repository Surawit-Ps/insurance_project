import { fetcher } from "@/services/api";

export async function getBookings() {
  return fetcher<{ id: string; title: string; date: string; description: string }[]>("/bookings");
}
