export interface CartItemInput {
  bookId: string;
  quantity: number;
}

export interface CartSummaryLine {
  bookId: string;
  title: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface CartSummaryResponse {
  items: CartSummaryLine[];
  grandTotal: number;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  address: string;
}

export interface WhatsAppOrderRequest {
  customer: CustomerDetails;
  items: CartItemInput[];
}

export interface WhatsAppOrderResponse {
  grandTotal: number;
  whatsappNumber: string;
  message: string;
  whatsappUrl: string;
}
