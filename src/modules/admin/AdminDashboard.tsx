import { useState } from 'react';
import styles from './AdminDashboard.module.css';

export interface AdminApplicationRow {
  id: string;
  brand_name: string;
  contact_name: string;
  email: string;
  city: string;
  category: string;
  instagram_handle: string;
  status: 'pending' | 'approved' | 'rejected' | 'waitlist';
}

interface Props {
  initialApplications: AdminApplicationRow[];
  isSupabaseConfigured: boolean;
}

export default function AdminDashboard({ initialApplications, isSupabaseConfigured }: Props) {
  const [rows, setRows] = useState<AdminApplicationRow[]>(initialApplications);
  const [feedback, setFeedback] = useState('');

  async function updateStatus(id: string, status: AdminApplicationRow['status']) {
    setFeedback('');
    try {
      const res = await fetch(`/api/admin/applications/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });

      if (!res.ok) {
        setFeedback('No se pudo actualizar el estado de la postulación.');
        return;
      }

      setRows((prev) => prev.map((row) => (row.id === id ? { ...row, status } : row)));
      setFeedback(`Estado actualizado a "${status}".`);
    } catch {
      setFeedback('Error de conexión al actualizar estado.');
    }
  }

  return (
    <div className={styles.wrapper}>
      {!isSupabaseConfigured && (
        <div className={styles.notice} role="note">
          <strong>Modo demostración local:</strong> Configura <code>PUBLIC_SUPABASE_URL</code> y{' '}
          <code>SUPABASE_SERVICE_ROLE_KEY</code> en <code>.env</code> para conectar con tu base de
          datos real y Supabase Auth.
        </div>
      )}

      {feedback && (
        <div className={styles.notice} role="status" aria-live="polite">
          {feedback}
        </div>
      )}

      <section aria-label="Postulaciones recibidas" className={styles.list}>
        {rows.length === 0 ? (
          <p>Aún no hay postulaciones registradas.</p>
        ) : (
          rows.map((app) => (
            <article key={app.id} className={styles.item}>
              <div className={styles.info}>
                <strong>
                  {app.brand_name} ({app.instagram_handle})
                </strong>
                <span>
                  {app.contact_name} · {app.email} · {app.city} · {app.category}
                </span>
                <span>
                  Estado actual: <strong>{app.status}</strong>
                </span>
              </div>
              <div className={styles.actions}>
                <button
                  type="button"
                  className={`${styles.btn} ${styles.btnApprove}`}
                  onClick={() => updateStatus(app.id, 'approved')}
                >
                  Aprobar
                </button>
                <button
                  type="button"
                  className={styles.btn}
                  onClick={() => updateStatus(app.id, 'waitlist')}
                >
                  Lista de espera
                </button>
                <button
                  type="button"
                  className={`${styles.btn} ${styles.btnReject}`}
                  onClick={() => updateStatus(app.id, 'rejected')}
                >
                  Rechazar
                </button>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}
