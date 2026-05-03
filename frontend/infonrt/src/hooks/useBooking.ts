import { useState, useEffect } from "react";
import { getBookings } from "@/services/booking.service";

export default function useBooking() {
  const [bookings, setBookings] = useState<{ id: string; title: string; date: string; description: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getBookings()
      .then((data) => setBookings(data))
      .catch((err) => setError((err as Error).message))
      .finally(() => setLoading(false));
  }, []);

  return { bookings, loading, error };
}
