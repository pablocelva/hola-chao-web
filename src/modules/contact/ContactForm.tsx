import { useState, type SyntheticEvent } from 'react';
import { contactSchema } from './schema';
import styles from './ContactForm.module.css';

type FieldErrors = Partial<Record<string, string[]>>;

export default function ContactForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});
    setFeedback('');

    const fd = new FormData(event.currentTarget);
    const payload = {
      name: String(fd.get('name') ?? ''),
      email: String(fd.get('email') ?? ''),
      topic: String(fd.get('topic') ?? 'duda'),
      message: String(fd.get('message') ?? ''),
    };

    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      setErrors(parsed.error.flatten().fieldErrors);
      setStatus('error');
      setFeedback('Revisa los campos marcados antes de enviar.');
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const body = (await res.json()) as { message?: string };
      if (!res.ok) {
        setStatus('error');
        setFeedback(body.message ?? 'No pudimos enviar tu mensaje.');
        return;
      }

      setStatus('success');
      setFeedback(body.message ?? '¡Mensaje enviado! Te responderemos pronto.');
      event.currentTarget.reset();
    } catch {
      setStatus('error');
      setFeedback('Error de conexión. Intenta nuevamente.');
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="contact-name">
            Nombre *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            className={styles.input}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
          />
          {errors.name?.[0] && (
            <span id="contact-name-error" className={styles.errorText}>
              {errors.name[0]}
            </span>
          )}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="contact-email">
            Correo electrónico *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={styles.input}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
          />
          {errors.email?.[0] && (
            <span id="contact-email-error" className={styles.errorText}>
              {errors.email[0]}
            </span>
          )}
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="contact-topic">
          Motivo *
        </label>
        <select id="contact-topic" name="topic" className={styles.select} defaultValue="duda">
          <option value="duda">Duda general sobre la feria</option>
          <option value="propuesta">Propuesta / Colaboración / Taller</option>
          <option value="prensa">Prensa y difusión</option>
          <option value="otro">Otro</option>
        </select>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="contact-message">
          Mensaje *
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          className={styles.textarea}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
        />
        {errors.message?.[0] && (
          <span id="contact-message-error" className={styles.errorText}>
            {errors.message[0]}
          </span>
        )}
      </div>

      {status === 'success' && (
        <div role="status" className={`${styles.statusBox} ${styles.statusSuccess}`}>
          {feedback}
        </div>
      )}

      {status === 'error' && feedback && (
        <div role="alert" className={`${styles.statusBox} ${styles.statusError}`}>
          {feedback}
        </div>
      )}

      <button type="submit" className={styles.submitBtn} disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Enviando...' : 'Enviar mensaje'}
      </button>
    </form>
  );
}
