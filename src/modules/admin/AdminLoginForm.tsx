import { useState, type SyntheticEvent } from 'react';
import styles from './AdminDashboard.module.css';

export default function AdminLoginForm() {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get('email') ?? '');
    const password = String(formData.get('password') ?? '');

    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const body = (await res.json()) as { message?: string };
      if (!res.ok) {
        setError(body.message ?? 'No se pudo iniciar sesión.');
        setLoading(false);
        return;
      }

      window.location.href = '/admin';
    } catch {
      setError('Error de conexión.');
      setLoading(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor="admin-email">
          Correo del equipo
        </label>
        <input
          id="admin-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className={styles.input}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="admin-password">
          Contraseña
        </label>
        <input
          id="admin-password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className={styles.input}
        />
      </div>

      {error && (
        <div role="alert" className={styles.notice}>
          {error}
        </div>
      )}

      <button type="submit" className={`${styles.btn} ${styles.btnApprove}`} disabled={loading}>
        {loading ? 'Ingresando...' : 'Ingresar al Panel'}
      </button>
    </form>
  );
}
