export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("th-TH", { style: "currency", currency: "THB" }).format(amount);
}

export function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("th-TH");
}
