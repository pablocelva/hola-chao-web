import { useState, type ChangeEvent, type SyntheticEvent } from 'react';
import { OFFICIAL_CATEGORIES } from '@modules/editions/data';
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
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []).slice(0, 5);
    setSelectedFiles(files.map((f) => f.name));
  }

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});
    setServerMessage('');

    const formData = new FormData(event.currentTarget);
    const payload = {
      editionId,
      participationMode: String(formData.get('participationMode') ?? 'solito'),
      contactName: String(formData.get('contactName') ?? ''),
      brandName: String(formData.get('brandName') ?? ''),
      email: String(formData.get('email') ?? ''),
      phone: String(formData.get('phone') ?? ''),
      category: String(formData.get('category') ?? 'ilustracion'),
      projectLinks: String(formData.get('projectLinks') ?? ''),
      workImages: selectedFiles,
      acceptedBases: formData.get('acceptedBases') === 'on',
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
      setSelectedFiles([]);
      event.currentTarget.reset();
    } catch {
      setStatus('error');
      setServerMessage('Error de conexión. Intenta nuevamente en unos segundos.');
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <fieldset className={styles.field} style={{ border: 0, padding: 0, margin: 0 }}>
        <legend className={styles.label}>¿Postularás de forma independiente o en equipo? *</legend>
        <div className={styles.radioGroup}>
          <label className={styles.radioOption}>
            <input type="radio" name="participationMode" value="solito" defaultChecked />
            <span>Solito</span>
          </label>
          <label className={styles.radioOption}>
            <input type="radio" name="participationMode" value="colectivo" />
            <span>Colectivo (máx. 2 artistas por stand)</span>
          </label>
        </div>
      </fieldset>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="contactName">
            Nombre del Postulante *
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

        <div className={styles.field}>
          <label className={styles.label} htmlFor="brandName">
            Nombre de tu proyecto o tus proyectos *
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
          <label className={styles.label} htmlFor="phone">
            Número de teléfono *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+56 9 1234 5678"
            required
            autoComplete="tel"
            className={styles.input}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
          />
          {errors.phone?.[0] && (
            <span id="phone-error" className={styles.errorText}>
              {errors.phone[0]}
            </span>
          )}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="category">
            Categoría oficial *
          </label>
          <select id="category" name="category" className={styles.select} defaultValue="ilustracion">
            {OFFICIAL_CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="projectLinks">
            Link de tu o tus proyectos (Instagram, web o portafolio) *
          </label>
          <input
            id="projectLinks"
            name="projectLinks"
            type="text"
            placeholder="https://instagram.com/tuproyecto"
            required
            className={styles.input}
            aria-invalid={Boolean(errors.projectLinks)}
            aria-describedby={errors.projectLinks ? 'projectLinks-error' : undefined}
          />
          {errors.projectLinks?.[0] && (
            <span id="projectLinks-error" className={styles.errorText}>
              {errors.projectLinks[0]}
            </span>
          )}
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="workImages">
          Envíanos 2 a 3 imágenes de tu trabajo (máx. 5 imágenes) *
        </label>
        <input
          id="workImages"
          name="workImages"
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileChange}
          className={styles.input}
          aria-invalid={Boolean(errors.workImages)}
          aria-describedby={errors.workImages ? 'workImages-error' : 'workImages-hint'}
        />
        <span id="workImages-hint" className={styles.fileHint}>
          Formatos de imagen (JPG, PNG, WebP). Recomendado hasta 10 MB por archivo.
        </span>
        {selectedFiles.length > 0 && (
          <ul className={styles.fileList} aria-label="Archivos seleccionados">
            {selectedFiles.map((name) => (
              <li key={name} className={styles.fileChip}>
                {name}
              </li>
            ))}
          </ul>
        )}
        {errors.workImages?.[0] && (
          <span id="workImages-error" className={styles.errorText}>
            {errors.workImages[0]}
          </span>
        )}
      </div>

      <div className={styles.field}>
        <label className={styles.checkboxOption}>
          <input
            type="checkbox"
            name="acceptedBases"
            aria-invalid={Boolean(errors.acceptedBases)}
            aria-describedby={errors.acceptedBases ? 'acceptedBases-error' : undefined}
          />
          <span>Estoy de acuerdo con la información entregada en las bases *</span>
        </label>
        {errors.acceptedBases?.[0] && (
          <span id="acceptedBases-error" className={styles.errorText}>
            {errors.acceptedBases[0]}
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
