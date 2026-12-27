/**
 * Contrato desacoplado de e-commerce (Adapter Pattern).
 * Permite integrar Shopify Storefront API en Fase 3 sin acoplar la UI al proveedor.
 */

export interface Money {
  amount: number;
  currencyCode: 'CLP' | 'USD';
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  description: string;
  price: Money;
  images: Array<{ url: string; alt: string }>;
  availableForSale: boolean;
  exhibitorName?: string;
}

export interface CartLine {
  id: string;
  productId: string;
  quantity: number;
  title: string;
  price: Money;
}

export interface Cart {
  id: string;
  checkoutUrl: string;
  lines: CartLine[];
  totalAmount: Money;
}

export interface CommerceProvider {
  listProducts(): Promise<Product[]>;
  getProductByHandle(handle: string): Promise<Product | null>;
  createCart(): Promise<Cart>;
  addCartLine(cartId: string, productId: string, quantity: number): Promise<Cart>;
}
