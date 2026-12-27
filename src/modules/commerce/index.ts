import { MockCommerceProvider } from './mockProvider';
import { ShopifyStorefrontProvider } from './shopifyProvider';
import type { CommerceProvider } from './types';

export function getCommerceProvider(): { provider: CommerceProvider; mode: 'shopify' | 'mock' } {
  const domain = import.meta.env.SHOPIFY_STORE_DOMAIN;
  const token = import.meta.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;

  if (domain && token) {
    return {
      provider: new ShopifyStorefrontProvider({ domain, storefrontAccessToken: token }),
      mode: 'shopify',
    };
  }

  return {
    provider: new MockCommerceProvider(),
    mode: 'mock',
  };
}
