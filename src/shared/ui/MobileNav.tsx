import { useCallback, useRef, useState } from 'react';
import { useClickOutside } from '@shared/hooks/useClickOutside';
import styles from './SiteHeader.module.css';

interface NavLink {
  href: string;
  label: string;
  isCurrent: boolean;
}

interface Props {
  links: NavLink[];
}

export default function MobileNav({ links }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setIsOpen(false), []);
  useClickOutside(drawerRef, isOpen, close);

  return (
    <div className={styles.mobileOnly}>
      <button
        type="button"
        className={styles.menuBtn}
        aria-label="Abrir menú de navegación"
        aria-expanded={isOpen}
        aria-controls="mobile-nav-drawer"
        onClick={() => setIsOpen(true)}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M3 6h18M3 12h18M3 18h18"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <div
        className={`${styles.overlay} ${isOpen ? styles.overlayOpen : ''}`}
        role="presentation"
        aria-hidden={!isOpen}
      >
        <div
          ref={drawerRef}
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal={isOpen}
          aria-label="Menú principal"
          className={`${styles.drawer} ${isOpen ? styles.drawerOpen : ''}`}
        >
          <div className={styles.drawerHeader}>
            <span className={styles.drawerTitle}>Menú</span>
            <button
              type="button"
              className={styles.closeBtn}
              aria-label="Cerrar menú"
              tabIndex={isOpen ? 0 : -1}
              onClick={close}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <nav aria-label="Navegación móvil">
            <ul className={styles.drawerList}>
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={styles.drawerLink}
                    aria-current={link.isCurrent ? 'page' : undefined}
                    tabIndex={isOpen ? 0 : -1}
                    onClick={close}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}
