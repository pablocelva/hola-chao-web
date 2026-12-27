import { useState, type SyntheticEvent } from 'react';
import { applicationSchema } from './schema';
import styles from './ApplicationForm.module.css';

interface Props {
  editionId: string;
  editionTitle: string;
}

type FieldErrors = Partial<Record<string, string[]>>;

export default function ApplicationForm({ editionId, editionTitle }: Props) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});
    setServerMessage('');

    const formData = new FormData(event.currentTarget);
    const payload = {
      editionId,
      brandName: String(formData.get('brandName') ?? ''),
      contactName: String(formData.get('contactName') ?? ''),
      email: String(formData.get('email') ?? ''),
      city: String(formData.get('city') ?? 'Concepción'),
      category: String(formData.get('category') ?? 'ilustracion'),
      instagramHandle: String(formData.get('instagramHandle') ?? ''),
      portfolioUrl: String(formData.get('portfolioUrl') ?? ''),
      description: String(formData.get('description') ?? ''),
    };

    const parsed = applicationSchema.safeParse(payload);
    if (!parsed.success) {
      setErrors(parsed.error.flatten().fieldErrors);
      setStatus('error');
      setServerMessage('Revisa los campos marcados antes de enviar.');
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });

      const body = (await response.json()) as { message?: string };
      if (!response.ok) {
        setStatus('error');
        setServerMessage(body.message ?? 'No pudimos registrar tu postulación.');
        return;
      }

      setStatus('success');
      setServerMessage(
        body.message ?? `¡Postulación recibida para ${editionTitle}! Revisa tu correo.`,
      );
      event.currentTarget.reset();
    } catch {
      setStatus('error');
      setServerMessage('Error de conexión. Intenta nuevamente en unos segundos.');
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="brandName">
            Nombre de marca o proyecto *
          </label>
          <input
            id="brandName"
            name="brandName"
            type="text"
            required
            className={styles.input}
            aria-invalid={Boolean(errors.brandName)}
            aria-describedby={errors.brandName ? 'brandName-error' : undefined}
          />
          {errors.brandName?.[0] && (
            <span id="brandName-error" className={styles.errorText}>
              {errors.brandName[0]}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="contactName">
            Nombre de contacto *
          </label>
          <input
            id="contactName"
            name="contactName"
            type="text"
            required
            className={styles.input}
            aria-invalid={Boolean(errors.contactName)}
            aria-describedby={errors.contactName ? 'contactName-error' : undefined}
          />
          {errors.contactName?.[0] && (
            <span id="contactName-error" className={styles.errorText}>
              {errors.contactName[0]}
            </span>
          )}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="email">
            Correo electrónico *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={styles.input}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email?.[0] && (
            <span id="email-error" className={styles.errorText}>
              {errors.email[0]}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="instagramHandle">
            Instagram *
          </label>
          <input
            id="instagramHandle"
            name="instagramHandle"
            type="text"
            placeholder="@tumarca"
            required
            className={styles.input}
            aria-invalid={Boolean(errors.instagramHandle)}
            aria-describedby={errors.instagramHandle ? 'instagramHandle-error' : undefined}
          />
          {errors.instagramHandle?.[0] && (
            <span id="instagramHandle-error" className={styles.errorText}>
              {errors.instagramHandle[0]}
            </span>
          )}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="city">
            Ciudad *
          </label>
          <select id="city" name="city" className={styles.select} defaultValue="Concepción">
            <option value="Concepción">Concepción</option>
            <option value="Santiago">Santiago</option>
            <option value="Otra">Otra ciudad</option>
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="category">
            Categoría *
          </label>
          <select id="category" name="category" className={styles.select} defaultValue="ilustracion">
            <option value="ilustracion">Dibujo / Ilustración</option>
            <option value="diseno">Diseño</option>
            <option value="manufactura">Manufactura / Oficio</option>
            <option value="editorial">Editorial / Fanzine</option>
            <option value="musica">Música</option>
            <option value="otro">Otro</option>
          </select>
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="portfolioUrl">
          Portafolio o web (opcional)
        </label>
        <input
          id="portfolioUrl"
          name="portfolioUrl"
          type="url"
          placeholder="https://..."
          className={styles.input}
          aria-invalid={Boolean(errors.portfolioUrl)}
          aria-describedby={errors.portfolioUrl ? 'portfolioUrl-error' : undefined}
        />
        {errors.portfolioUrl?.[0] && (
          <span id="portfolioUrl-error" className={styles.errorText}>
            {errors.portfolioUrl[0]}
          </span>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="description">
          Cuéntanos sobre tu proyecto y qué productos llevarías *
        </label>
        <textarea
          id="description"
          name="description"
          required
          className={styles.textarea}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? 'description-error' : undefined}
        />
        {errors.description?.[0] && (
          <span id="description-error" className={styles.errorText}>
            {errors.description[0]}
          </span>
        )}
      </div>

      {status === 'success' && (
        <div role="status" className={`${styles.statusBox} ${styles.statusSuccess}`}>
          {serverMessage}
        </div>
      )}

      {status === 'error' && serverMessage && (
        <div role="alert" className={`${styles.statusBox} ${styles.statusError}`}>
          {serverMessage}
        </div>
      )}

      <button type="submit" className={styles.submitBtn} disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Enviando...' : 'Enviar postulación'}
      </button>
    </form>
  );
}
