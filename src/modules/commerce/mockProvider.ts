import type { Cart, CommerceProvider, Money, Product } from './types';

export function formatMoney(money: Money): string {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: money.currencyCode,
    maximumFractionDigits: money.currencyCode === 'CLP' ? 0 : 2,
  }).format(money.amount);
}

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'gid://shopify/Product/1',
    handle: 'polera-tie-dye-hola-chao',
    title: 'Polera Tie-Dye Edición Concepción',
    description:
      'Polera de algodón 100% teñida a mano en tonos rosado y celeste pastel con serigrafía al agua.',
    price: { amount: 22000, currencyCode: 'CLP' },
    images: [
      {
        url: '',
        alt: 'Polera tie-dye pastel rosado y celeste con gráfica de Feria Hola Chao',
      },
    ],
    availableForSale: true,
    exhibitorName: 'Hola Chao Merch',
  },
  {
    id: 'gid://shopify/Product/2',
    handle: 'print-risografia-sol-luna',
    title: 'Print Risografía Sol & Luna (A3)',
    description:
      'Edición limitada de 50 copias numeradas en papel de algodón 250g, impresa a 3 tintas en Concepción.',
    price: { amount: 14000, currencyCode: 'CLP' },
    images: [
      {
        url: '',
        alt: 'Ilustración en risografía de los personajes sol y luna de Feria Hola Chao',
      },
    ],
    availableForSale: true,
    exhibitorName: 'Taller Risografía Sur',
  },
  {
    id: 'gid://shopify/Product/3',
    handle: 'fanzine-archivo-2009-2026',
    title: 'Fanzine Archivo Hola Chao 2009–2026',
    description:
      'Compilado impreso de 48 páginas con afiches, fotografías y textos de expositores históricos.',
    price: { amount: 9500, currencyCode: 'CLP' },
    images: [
      {
        url: '',
        alt: 'Portada del fanzine recopilatorio de Feria Hola Chao 2009-2026',
      },
    ],
    availableForSale: true,
    exhibitorName: 'Editorial Hola Chao',
  },
];

export class MockCommerceProvider implements CommerceProvider {
  private carts = new Map<string, Cart>();

  async listProducts(): Promise<Product[]> {
    return MOCK_PRODUCTS;
  }

  async getProductByHandle(handle: string): Promise<Product | null> {
    return MOCK_PRODUCTS.find((p) => p.handle === handle) ?? null;
  }

  async createCart(): Promise<Cart> {
    const id = `mock-cart-${Date.now()}`;
    const cart: Cart = {
      id,
      checkoutUrl: '#checkout-demo',
      lines: [],
      totalAmount: { amount: 0, currencyCode: 'CLP' },
    };
    this.carts.set(id, cart);
    return cart;
  }

  async addCartLine(cartId: string, productId: string, quantity: number): Promise<Cart> {
    const cart = this.carts.get(cartId) ?? (await this.createCart());
    const product = MOCK_PRODUCTS.find((p) => p.id === productId);
    if (!product) {
      throw new Error(`Producto no encontrado: ${productId}`);
    }

    const existing = cart.lines.find((line) => line.productId === productId);
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.lines.push({
        id: `line-${productId}`,
        productId: product.id,
        quantity,
        title: product.title,
        price: product.price,
      });
    }

    const total = cart.lines.reduce((acc, line) => acc + line.price.amount * line.quantity, 0);
    cart.totalAmount = { amount: total, currencyCode: 'CLP' };
    this.carts.set(cart.id, cart);
    return cart;
  }
}
