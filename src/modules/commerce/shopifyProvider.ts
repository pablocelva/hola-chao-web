import type { Cart, CommerceProvider, Product } from './types';

interface ShopifyConfig {
  domain: string;
  storefrontAccessToken: string;
  apiVersion?: string;
}

/**
 * Adaptador real para Shopify Storefront API (GraphQL).
 * Se activa automáticamente al definir SHOPIFY_STORE_DOMAIN y SHOPIFY_STOREFRONT_ACCESS_TOKEN.
 */
export class ShopifyStorefrontProvider implements CommerceProvider {
  private readonly endpoint: string;
  private readonly token: string;

  constructor(config: ShopifyConfig) {
    const version = config.apiVersion ?? '2025-01';
    this.endpoint = `https://${config.domain}/api/${version}/graphql.json`;
    this.token = config.storefrontAccessToken;
  }

  private async query<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
    const response = await fetch(this.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': this.token,
      },
      body: JSON.stringify({ query, variables }),
    });

    if (!response.ok) {
      throw new Error(`Shopify Storefront API error: ${response.status}`);
    }

    const json = (await response.json()) as { data?: T; errors?: Array<{ message: string }> };
    if (json.errors?.length || !json.data) {
      throw new Error(json.errors?.[0]?.message ?? 'Error inesperado en Shopify Storefront API');
    }

    return json.data;
  }

  async listProducts(): Promise<Product[]> {
    const gql = `
      query ListProducts {
        products(first: 24) {
          nodes {
            id
            handle
            title
            description
            availableForSale
            vendor
            priceRange {
              minVariantPrice { amount currencyCode }
            }
            images(first: 3) {
              nodes { url altText }
            }
          }
        }
      }
    `;

    interface Response {
      products: {
        nodes: Array<{
          id: string;
          handle: string;
          title: string;
          description: string;
          availableForSale: boolean;
          vendor: string;
          priceRange: { minVariantPrice: { amount: string; currencyCode: 'CLP' | 'USD' } };
          images: { nodes: Array<{ url: string; altText: string | null }> };
        }>;
      };
    }

    const data = await this.query<Response>(gql);
    return data.products.nodes.map((node) => ({
      id: node.id,
      handle: node.handle,
      title: node.title,
      description: node.description,
      availableForSale: node.availableForSale,
      exhibitorName: node.vendor,
      price: {
        amount: Number(node.priceRange.minVariantPrice.amount),
        currencyCode: node.priceRange.minVariantPrice.currencyCode,
      },
      images: node.images.nodes.map((img) => ({
        url: img.url,
        alt: img.altText ?? node.title,
      })),
    }));
  }

  async getProductByHandle(handle: string): Promise<Product | null> {
    const products = await this.listProducts();
    return products.find((p) => p.handle === handle) ?? null;
  }

  async createCart(): Promise<Cart> {
    const gql = `
      mutation CreateCart {
        cartCreate {
          cart {
            id
            checkoutUrl
            cost { totalAmount { amount currencyCode } }
          }
        }
      }
    `;

    interface Response {
      cartCreate: {
        cart: {
          id: string;
          checkoutUrl: string;
          cost: { totalAmount: { amount: string; currencyCode: 'CLP' | 'USD' } };
        };
      };
    }

    const data = await this.query<Response>(gql);
    return {
      id: data.cartCreate.cart.id,
      checkoutUrl: data.cartCreate.cart.checkoutUrl,
      lines: [],
      totalAmount: {
        amount: Number(data.cartCreate.cart.cost.totalAmount.amount),
        currencyCode: data.cartCreate.cart.cost.totalAmount.currencyCode,
      },
    };
  }

  async addCartLine(cartId: string, productId: string, quantity: number): Promise<Cart> {
    const gql = `
      mutation AddCartLine($cartId: ID!, $lines: [CartLineInput!]!) {
        cartLinesAdd(cartId: $cartId, lines: $lines) {
          cart {
            id
            checkoutUrl
            cost { totalAmount { amount currencyCode } }
            lines(first: 20) {
              nodes {
                id
                quantity
                merchandise {
                  ... on ProductVariant {
                    id
                    title
                    price { amount currencyCode }
                  }
                }
              }
            }
          }
        }
      }
    `;

    interface Response {
      cartLinesAdd: {
        cart: {
          id: string;
          checkoutUrl: string;
          cost: { totalAmount: { amount: string; currencyCode: 'CLP' | 'USD' } };
          lines: {
            nodes: Array<{
              id: string;
              quantity: number;
              merchandise: {
                id: string;
                title: string;
                price: { amount: string; currencyCode: 'CLP' | 'USD' };
              };
            }>;
          };
        };
      };
    }

    const data = await this.query<Response>(gql, {
      cartId,
      lines: [{ merchandiseId: productId, quantity }],
    });

    const cart = data.cartLinesAdd.cart;
    return {
      id: cart.id,
      checkoutUrl: cart.checkoutUrl,
      totalAmount: {
        amount: Number(cart.cost.totalAmount.amount),
        currencyCode: cart.cost.totalAmount.currencyCode,
      },
      lines: cart.lines.nodes.map((node) => ({
        id: node.id,
        productId: node.merchandise.id,
        quantity: node.quantity,
        title: node.merchandise.title,
        price: {
          amount: Number(node.merchandise.price.amount),
          currencyCode: node.merchandise.price.currencyCode,
        },
      })),
    };
  }
}
