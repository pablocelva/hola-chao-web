import { describe, expect, it } from 'vitest';
import { formatMoney, MockCommerceProvider } from './mockProvider';

describe('commerce module (MockCommerceProvider)', () => {
  it('formatea precios en CLP correctamente', () => {
    expect(formatMoney({ amount: 22000, currencyCode: 'CLP' })).toContain('22.000');
  });

  it('lista productos y permite buscar por handle', async () => {
    const provider = new MockCommerceProvider();
    const products = await provider.listProducts();
    expect(products.length).toBeGreaterThanOrEqual(3);

    const found = await provider.getProductByHandle('polera-tie-dye-hola-chao');
    expect(found?.title).toContain('Polera Tie-Dye');

    const missing = await provider.getProductByHandle('no-existe');
    expect(missing).toBeNull();
  });

  it('crea carrito y acumula líneas con total correcto', async () => {
    const provider = new MockCommerceProvider();
    const cart = await provider.createCart();
    expect(cart.totalAmount.amount).toBe(0);

    const updated = await provider.addCartLine(cart.id, 'gid://shopify/Product/1', 2);
    expect(updated.lines).toHaveLength(1);
    expect(updated.totalAmount.amount).toBe(44000);
  });
});
