import { useState, useEffect } from "react";
import { getPaymentMethods } from "@/services/payment.service";

export default function usePayment() {
  const [methods, setMethods] = useState<{ id: string; name: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getPaymentMethods()
      .then((data) => setMethods(data))
      .catch((err) => setError((err as Error).message))
      .finally(() => setLoading(false));
  }, []);

  return { methods, loading, error };
}
