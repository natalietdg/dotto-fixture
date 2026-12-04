// The order shape the checkout and invoice services read.
export interface OrderDto {
  id: string;
  price: number;
  currency?: string;
}

export interface InvoiceDto {
  order: OrderDto;
  issuedAt: string | number;
}
