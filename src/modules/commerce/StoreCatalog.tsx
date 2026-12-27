import { useState } from 'react';
import { formatMoney } from './mockProvider';
import type { Product } from './types';
import styles from './StoreCatalog.module.css';

interface CartEntry {
  product: Product;
  quantity: number;
}

interface Props {
  products: Product[];
  mode: 'shopify' | 'mock';
}

export default function StoreCatalog({ products, mode }: Props) {
  const [entries, setEntries] = useState<CartEntry[]>([]);

  function addToCart(product: Product) {
    setEntries((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }

  const totalAmount = entries.reduce(
    (sum, item) => sum + item.product.price.amount * item.quantity,
    0,
  );

  return (
    <div className={styles.layout}>
      <section aria-label="Catálogo de productos" className={styles.grid}>
        {products.map((product) => (
          <article key={product.id} className={styles.card}>
            <div
              className={styles.thumb}
              role="img"
              aria-label={product.images[0]?.alt ?? product.title}
            >
              <span>{product.exhibitorName ?? 'Hola Chao'}</span>
            </div>
            <div className={styles.body}>
              <a href={`/tienda/${product.handle}`} className={styles.titleLink}>
                {product.title}
              </a>
              <p className={styles.price}>{formatMoney(product.price)}</p>
              <p>{product.description}</p>
              <button
                type="button"
                className={styles.addBtn}
                onClick={() => addToCart(product)}
              >
                Agregar al carrito
              </button>
            </div>
          </article>
        ))}
      </section>

      <aside className={styles.cart} aria-label="Carrito de compras">
        <h2>Carrito ({entries.reduce((acc, i) => acc + i.quantity, 0)})</h2>
        {entries.length === 0 ? (
          <p>Tu carrito está vacío. Agrega piezas de diseño local.</p>
        ) : (
          <>
            <ul className={styles.cartList}>
              {entries.map((entry) => (
                <li key={entry.product.id} className={styles.cartItem}>
                  <span>
                    {entry.quantity}× {entry.product.title}
                  </span>
                  <strong>
                    {formatMoney({
                      amount: entry.product.price.amount * entry.quantity,
                      currencyCode: entry.product.price.currencyCode,
                    })}
                  </strong>
                </li>
              ))}
            </ul>
            <p aria-live="polite">
              <strong>
                Total: {formatMoney({ amount: totalAmount, currencyCode: 'CLP' })}
              </strong>
            </p>
            <a href="#checkout" className={styles.checkoutBtn}>
              {mode === 'shopify' ? 'Ir a pagar en Shopify' : 'Checkout (Modo Demo)'}
            </a>
          </>
        )}
      </aside>
    </div>
  );
}
