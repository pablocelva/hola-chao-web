import { useMemo, useState } from 'react';
import {
  filterArchiveItems,
  getAvailableYears,
  type ArchiveCity,
  type ArchiveItem,
} from './types';
import styles from './ArchiveGallery.module.css';

interface Props {
  items: ArchiveItem[];
}

export default function ArchiveGallery({ items }: Props) {
  const [city, setCity] = useState<ArchiveCity | 'all'>('all');
  const [year, setYear] = useState<number | 'all'>('all');
  const [category, setCategory] = useState<ArchiveItem['category'] | 'all'>('all');

  const years = useMemo(() => getAvailableYears(items), [items]);
  const filtered = useMemo(
    () => filterArchiveItems(items, { city, year, category }),
    [items, city, year, category],
  );

  return (
    <div>
      <section className={styles.controls} aria-label="Filtros del archivo histórico">
        <div className={styles.controlGroup}>
          <label className={styles.label} htmlFor="archive-city">
            Ciudad
          </label>
          <select
            id="archive-city"
            className={styles.select}
            value={city}
            onChange={(e) => setCity(e.target.value as ArchiveCity | 'all')}
          >
            <option value="all">Todas</option>
            <option value="Concepción">Concepción</option>
            <option value="Santiago">Santiago</option>
          </select>
        </div>

        <div className={styles.controlGroup}>
          <label className={styles.label} htmlFor="archive-year">
            Año
          </label>
          <select
            id="archive-year"
            className={styles.select}
            value={String(year)}
            onChange={(e) =>
              setYear(e.target.value === 'all' ? 'all' : Number(e.target.value))
            }
          >
            <option value="all">Todos (2009–2027)</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.controlGroup}>
          <label className={styles.label} htmlFor="archive-category">
            Tipo de registro
          </label>
          <select
            id="archive-category"
            className={styles.select}
            value={category}
            onChange={(e) => setCategory(e.target.value as ArchiveItem['category'] | 'all')}
          >
            <option value="all">Todos</option>
            <option value="afiche">Afiches</option>
            <option value="expositores">Expositores</option>
            <option value="musica">Música en vivo</option>
            <option value="registro">Registro histórico</option>
          </select>
        </div>
      </section>

      <p className={styles.counter} aria-live="polite">
        Mostrando {filtered.length} {filtered.length === 1 ? 'registro' : 'registros'}.
      </p>

      <div className={styles.grid}>
        {filtered.map((item) => (
          <article key={item.id} className={styles.card}>
            <div className={styles.mediaPlaceholder} role="img" aria-label={item.altText}>
              <span>{item.year}</span>
              <span>{item.city}</span>
            </div>
            <div className={styles.cardBody}>
              <span className={styles.meta}>
                {item.category} · {item.editionTitle}
              </span>
              <h2 className={styles.cardTitle}>{item.title}</h2>
              <p>{item.altText}</p>
              {item.credits && <p className={styles.credits}>Créditos: {item.credits}</p>}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
