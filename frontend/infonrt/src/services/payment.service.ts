import { fetcher } from "@/services/api";

export async function getPaymentMethods() {
  return fetcher<{ id: string; name: string }[]>("/payment-methods");
}
