export interface PaymentState {
  selectedMethod: string | null;
}

const state: PaymentState = {
  selectedMethod: null,
};

export function setSelectedPaymentMethod(method: string) {
  state.selectedMethod = method;
}

export function getSelectedPaymentMethod() {
  return state.selectedMethod;
}
