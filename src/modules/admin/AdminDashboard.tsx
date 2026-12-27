import { useState, type SyntheticEvent } from 'react';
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

export interface AdminEditionRow {
  id: string;
  slug: string;
  title: string;
  city: string;
  venue: string;
  applications_open: boolean;
}

export interface AdminArchiveRow {
  id: string;
  year: number;
  city: string;
  title: string;
  cloudinary_public_id: string;
}

interface Props {
  initialApplications: AdminApplicationRow[];
  initialEditions: AdminEditionRow[];
  initialArchive: AdminArchiveRow[];
  isSupabaseConfigured: boolean;
  adminEmail: string;
}

type TabKey = 'applications' | 'editions' | 'archive';

export default function AdminDashboard({
  initialApplications,
  initialEditions,
  initialArchive,
  isSupabaseConfigured,
  adminEmail,
}: Props) {
  const [activeTab, setActiveTab] = useState<TabKey>('applications');
  const [applications, setApplications] = useState<AdminApplicationRow[]>(initialApplications);
  const [editions, setEditions] = useState<AdminEditionRow[]>(initialEditions);
  const [archiveItems, setArchiveItems] = useState<AdminArchiveRow[]>(initialArchive);
  const [feedback, setFeedback] = useState('');

  async function handleLogout() {
    await fetch('/api/admin/auth/logout', { method: 'POST' });
    window.location.href = '/admin/login';
  }

  async function updateStatus(id: string, status: AdminApplicationRow['status']) {
    setFeedback('');
    const res = await fetch(`/api/admin/applications/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });

    if (!res.ok) {
      setFeedback('No se pudo actualizar el estado de la postulación.');
      return;
    }

    setApplications((prev) => prev.map((row) => (row.id === id ? { ...row, status } : row)));
    setFeedback(`Estado actualizado a "${status}".`);
  }

  async function handleCreateEdition(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback('');
    const fd = new FormData(event.currentTarget);

    const payload = {
      slug: String(fd.get('slug') ?? ''),
      title: String(fd.get('title') ?? ''),
      city: String(fd.get('city') ?? 'Concepción'),
      venue: String(fd.get('venue') ?? ''),
      startsAt: String(fd.get('startsAt') ?? ''),
      endsAt: String(fd.get('endsAt') ?? ''),
      isCurrent: fd.get('isCurrent') === 'on',
      applicationsOpen: fd.get('applicationsOpen') === 'on',
      summary: String(fd.get('summary') ?? ''),
    };

    const res = await fetch('/api/admin/editions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      setFeedback('Error al crear edición. Verifica el slug y los campos.');
      return;
    }

    const created = (await res.json()) as AdminEditionRow;
    setEditions((prev) => [created, ...prev]);
    setFeedback(`Edición "${created.title}" creada.`);
    event.currentTarget.reset();
  }

  async function handleCreateArchive(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback('');
    const fd = new FormData(event.currentTarget);

    const payload = {
      year: Number(fd.get('year') ?? 2027),
      city: String(fd.get('city') ?? 'Concepción'),
      title: String(fd.get('title') ?? ''),
      cloudinaryPublicId: String(fd.get('cloudinaryPublicId') ?? ''),
      altText: String(fd.get('altText') ?? ''),
      credits: String(fd.get('credits') ?? ''),
    };

    const res = await fetch('/api/admin/archive', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      setFeedback('Error al agregar registro al archivo.');
      return;
    }

    const created = (await res.json()) as AdminArchiveRow;
    setArchiveItems((prev) => [created, ...prev]);
    setFeedback(`Registro "${created.title}" agregado al archivo.`);
    event.currentTarget.reset();
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.topBar}>
        <div role="tablist" aria-label="Secciones de administración" className={styles.tabList}>
          <button
            type="button"
            role="tab"
            className={styles.tabBtn}
            aria-selected={activeTab === 'applications'}
            onClick={() => setActiveTab('applications')}
          >
            Postulaciones ({applications.length})
          </button>
          <button
            type="button"
            role="tab"
            className={styles.tabBtn}
            aria-selected={activeTab === 'editions'}
            onClick={() => setActiveTab('editions')}
          >
            Ediciones ({editions.length})
          </button>
          <button
            type="button"
            role="tab"
            className={styles.tabBtn}
            aria-selected={activeTab === 'archive'}
            onClick={() => setActiveTab('archive')}
          >
            Archivo ({archiveItems.length})
          </button>
        </div>

        <div className={styles.actions}>
          <span>{adminEmail}</span>
          <button type="button" className={styles.btn} onClick={handleLogout}>
            Cerrar sesión
          </button>
        </div>
      </div>

      {!isSupabaseConfigured && (
        <div className={styles.notice} role="note">
          <strong>Modo demostración local:</strong> Configura <code>PUBLIC_SUPABASE_URL</code> y{' '}
          <code>SUPABASE_SERVICE_ROLE_KEY</code> en <code>.env</code> para activar Supabase Auth y
          persistencia real.
        </div>
      )}

      {feedback && (
        <div className={styles.notice} role="status" aria-live="polite">
          {feedback}
        </div>
      )}

      {activeTab === 'applications' && (
        <section role="tabpanel" aria-label="Postulaciones" className={styles.list}>
          {applications.map((app) => (
            <article key={app.id} className={styles.item}>
              <div className={styles.info}>
                <strong>
                  {app.brand_name} ({app.instagram_handle})
                </strong>
                <span>
                  {app.contact_name} · {app.email} · {app.city} · {app.category}
                </span>
                <span>
                  Estado: <strong>{app.status}</strong>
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
          ))}
        </section>
      )}

      {activeTab === 'editions' && (
        <section role="tabpanel" aria-label="Ediciones" className={styles.wrapper}>
          <form className={styles.form} onSubmit={handleCreateEdition}>
            <h2>Nueva edición</h2>
            <div className={styles.row}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="ed-title">
                  Título
                </label>
                <input id="ed-title" name="title" required className={styles.input} />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="ed-slug">
                  Slug (sin espacios)
                </label>
                <input
                  id="ed-slug"
                  name="slug"
                  placeholder="festival-concepcion-2027"
                  required
                  className={styles.input}
                />
              </div>
            </div>
            <div className={styles.row}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="ed-city">
                  Ciudad
                </label>
                <select id="ed-city" name="city" className={styles.select}>
                  <option value="Concepción">Concepción</option>
                  <option value="Santiago">Santiago</option>
                  <option value="Otra">Otra</option>
                </select>
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="ed-venue">
                  Lugar
                </label>
                <input id="ed-venue" name="venue" required className={styles.input} />
              </div>
            </div>
            <div className={styles.row}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="ed-start">
                  Inicio
                </label>
                <input
                  id="ed-start"
                  name="startsAt"
                  type="datetime-local"
                  required
                  className={styles.input}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="ed-end">
                  Término
                </label>
                <input
                  id="ed-end"
                  name="endsAt"
                  type="datetime-local"
                  required
                  className={styles.input}
                />
              </div>
            </div>
            <button type="submit" className={`${styles.btn} ${styles.btnApprove}`}>
              Crear edición
            </button>
          </form>

          <div className={styles.list}>
            {editions.map((ed) => (
              <article key={ed.id} className={styles.item}>
                <div className={styles.info}>
                  <strong>{ed.title}</strong>
                  <span>
                    {ed.city} · {ed.venue} · /{ed.slug}
                  </span>
                </div>
                <span>{ed.applications_open ? 'Convocatoria abierta' : 'Cerrada'}</span>
              </article>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'archive' && (
        <section role="tabpanel" aria-label="Archivo histórico" className={styles.wrapper}>
          <form className={styles.form} onSubmit={handleCreateArchive}>
            <h2>Nuevo registro de archivo (Cloudinary)</h2>
            <div className={styles.row}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="ar-title">
                  Título
                </label>
                <input id="ar-title" name="title" required className={styles.input} />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="ar-year">
                  Año (2009+)
                </label>
                <input
                  id="ar-year"
                  name="year"
                  type="number"
                  min={2009}
                  defaultValue={2026}
                  required
                  className={styles.input}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="ar-city">
                  Ciudad
                </label>
                <select id="ar-city" name="city" className={styles.select}>
                  <option value="Concepción">Concepción</option>
                  <option value="Santiago">Santiago</option>
                  <option value="Otra">Otra</option>
                </select>
              </div>
            </div>
            <div className={styles.row}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="ar-cloud">
                  Cloudinary Public ID
                </label>
                <input
                  id="ar-cloud"
                  name="cloudinaryPublicId"
                  placeholder="hola-chao/2026/afiche-01"
                  required
                  className={styles.input}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="ar-alt">
                  Texto alternativo (Accesibilidad)
                </label>
                <input id="ar-alt" name="altText" required className={styles.input} />
              </div>
            </div>
            <button type="submit" className={`${styles.btn} ${styles.btnApprove}`}>
              Agregar al archivo
            </button>
          </form>

          <div className={styles.list}>
            {archiveItems.map((item) => (
              <article key={item.id} className={styles.item}>
                <div className={styles.info}>
                  <strong>
                    {item.year} · {item.title}
                  </strong>
                  <span>
                    {item.city} · Cloudinary: <code>{item.cloudinary_public_id}</code>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
