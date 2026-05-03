export interface PaymentMethod {
  id: string;
  name: string;
}

export interface PaymentReceipt {
  transactionId: string;
  status: string;
  amount: number;
}
