import { useState } from 'react';
import styles from './FaqSection.module.css';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  linkHref?: string;
  linkLabel?: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'entrada',
    question: '¿La entrada a la feria es gratuita?',
    answer:
      'Sí, Feria Hola Chao es un espacio seguro, familiar y abierto a todo público con entrada liberada.',
  },
  {
    id: 'postular',
    question: '¿Cómo puedo postular con mi marca o proyecto?',
    answer:
      'Debes revisar las bases oficiales (categorías permitidas, normas de convivencia y prohibición de IA/reventa) y completar el formulario con 2 a 3 imágenes de tu trabajo.',
    linkHref: '/postular',
    linkLabel: 'Ir a Bases y Postular',
  },
  {
    id: 'stand',
    question: '¿Qué incluye el stand?',
    answer:
      'El espacio puede usarse de manera individual o compartida (máximo 2 artistas) e incluye 1 mesa de 1,50 × 80 cm, 2 sillas plegables, participación en el Concurso HOLACHAO (10 premios a repartir) y difusión en redes y registros del evento. Revisa los valores y condiciones completas en las bases.',
    linkHref: '/postular',
    linkLabel: 'Ver bases y valores',
  },
  {
    id: 'ubicacion',
    question: '¿Dónde y en qué horario se realiza la próxima edición?',
    answer:
      'Las ediciones de Enero (2 y 3) y Febrero (13 y 14) se realizan en Espacio Veta, Santo Domingo 1060, Santiago Centro, de 14:00 a 20:00 hrs.',
  },
  {
    id: 'ciudades',
    question: '¿En qué ciudades se realiza Feria Hola Chao?',
    answer:
      'Nacimos en Concepción en 2009 y también realizamos ediciones en Santiago. Puedes revisar afiches y registros históricos de ambas ciudades en nuestro archivo.',
    linkHref: '/archivo',
    linkLabel: 'Explorar Archivo',
  },
];

export default function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  function toggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <div className={styles.list}>
      {FAQ_ITEMS.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className={styles.item} data-open={isOpen}>
            <h3 className={styles.questionHeading}>
              <button
                type="button"
                className={styles.trigger}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                id={`faq-trigger-${item.id}`}
                onClick={() => toggle(item.id)}
              >
                <span>{item.question}</span>
                <span className={styles.icon} aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M6 9l6 6 6-6"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>
            </h3>

            <div
              id={`faq-panel-${item.id}`}
              role="region"
              aria-labelledby={`faq-trigger-${item.id}`}
              className={`${styles.panel} ${isOpen ? styles.panelOpen : ''}`}
            >
              <div className={styles.panelInner}>
                <p className={styles.answer}>
                  {item.answer}{' '}
                  {item.linkHref && item.linkLabel && (
                    <a href={item.linkHref} className={styles.inlineLink}>
                      {item.linkLabel} →
                    </a>
                  )}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
