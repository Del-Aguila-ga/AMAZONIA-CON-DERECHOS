import React, { useState, useEffect } from 'react';
import {
  useCms,
  PROBLEM_TOPICS,
  SENSITIZATION_LINE_GROUPS,
  ALL_SENSITIZATION_LINES,
} from '../context/CmsContext';
import imgBelen from '../assets/real-belen-palafitos.jpg';
import imgEscuela from '../assets/real/real-colegio-awajun.jpg';
import imgPosta from '../assets/real/real-nauta-loreto.jpg';
import imgLancha from '../assets/real/real-yurimaguas-lancha.jpg';
import imgMaranon from '../assets/real-maranon-loreto.jpg';
import imgTigre from '../assets/real-rio-tigre-loreto.jpg';
import {
  IconX,
  IconShield,
  IconCheckCircle2,
  IconSparkles,
  IconAlertCircle,
} from './Icons';

const SECTION_LABELS = [
  { key: 'galeria', label: '02 · Galería Real de Loreto' },
  { key: 'pobreza', label: '03 · Pobreza Multidimensional' },
  { key: 'fuentes', label: '04 · Fuentes Oficiales' },
  { key: 'condorcanqui', label: '05 · Caso Condorcanqui' },
  { key: 'derechos', label: '06 · Conoce tus Derechos' },
  { key: 'mapa', label: '07 · Mapa Provincial Loreto' },
  { key: 'historias', label: '08 · Historias que Necesitan ser Escuchadas' },
  { key: 'ayuda', label: '09 · Dónde Recibir Ayuda' },
  { key: 'propuestas', label: '10 · Propuestas Ciudadanas' },
  { key: 'actividades', label: '11 · Actividades Solidarias Abiertas' },
  { key: 'voluntariado', label: '12 · Directorio y Registro de Voluntariado' },
];

const PHOTO_OPTIONS = [
  { key: 'belen', label: 'Belén / Palafitos', src: imgBelen },
  { key: 'escuela', label: 'Escuela Amazónica', src: imgEscuela },
  { key: 'posta', label: 'Comunidad Nauta', src: imgPosta },
  { key: 'lancha', label: 'Lancha Fluvial', src: imgLancha },
  { key: 'maranon', label: 'Río Marañón', src: imgMaranon },
  { key: 'tigre', label: 'Río Tigre', src: imgTigre },
];

export default function CmsPortalModal() {
  const {
    organizations,
    coordinators,
    activities,
    activitySignups,
    citizenStories,
    proposals,
    siteConfig,
    cmsSession,
    activeCoordinator,
    cmsModalOpen,
    cmsModalTab,
    closeCmsPortal,
    loginAsAdmin,
    updateAdminSecret,
    loginAsCoordinator,
    quickLoginCoordinator,
    logoutCms,
    applyAsCoordinator,
    updateCoordinatorStatus,
    deleteCoordinator,
    deleteOrganization,
    approveOrganizationDirect,
    createActivity,
    updateActivityStatus,
    toggleActivityFeatured,
    deleteActivity,
    deleteCitizenStory,
    deleteProposal,
    updateSiteConfig,
    toggleSectionVisibility,
    resetSiteConfig,
  } = useCms();

  const [authMode, setAuthMode] = useState('coordinator'); // 'coordinator' | 'admin'
  const [coordAuthMode, setCoordAuthMode] = useState('login'); // 'login' | 'apply'
  const [adminCodeInput, setAdminCodeInput] = useState('');
  const [coordEmailInput, setCoordEmailInput] = useState('');
  const [coordPassInput, setCoordPassInput] = useState('');
  const [authError, setAuthError] = useState('');

  const [applyForm, setApplyForm] = useState({
    name: '',
    orgName: '',
    type: 'Organización Juvenil Loretana',
    email: '',
    phone: '',
    province: 'Maynas (Iquitos / Belén)',
    focusArea: ALL_SENSITIZATION_LINES[0],
    accessCode: '',
    description: '',
  });

  // Coordinator panel state
  const [activityForm, setActivityForm] = useState({
    title: '',
    topic: PROBLEM_TOPICS[0],
    date: '2026-12-20',
    time: '09:00 AM',
    location: '',
    modality: 'Presencial abierta a ciudadanos',
    slots: 30,
    imageKey: 'belen',
    description: '',
  });
  const [coordNotice, setCoordNotice] = useState('');
  const [coordError, setCoordError] = useState('');
  const [expandedActivityId, setExpandedActivityId] = useState(null);

  // Admin tabs & security form
  const [adminTab, setAdminTab] = useState('actividades'); // 'coordinadores' | 'actividades' | 'contenidos' | 'pagina'
  const [secretForm, setSecretForm] = useState({ current: '', next: '' });
  const [secretMsg, setSecretMsg] = useState('');

  useEffect(() => {
    if (cmsModalOpen) {
      setAuthError('');
      setAuthMode(cmsModalTab === 'admin' ? 'admin' : 'coordinator');
    }
  }, [cmsModalOpen, cmsModalTab]);

  useEffect(() => {
    if (!cmsModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeCmsPortal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [cmsModalOpen, closeCmsPortal]);

  if (!cmsModalOpen) return null;

  const pendingCoords = coordinators.filter((c) => c.status === 'pendiente');
  const approvedCoords = coordinators.filter((c) => c.status === 'aprobado');
  const otherCoords = coordinators.filter(
    (c) => c.status !== 'pendiente' && c.status !== 'aprobado'
  );

  const pendingActivities = activities.filter((a) => a.status === 'pendiente');
  const publishedActivities = activities.filter((a) => a.status === 'aprobada');
  const otherActivities = activities.filter(
    (a) => a.status !== 'pendiente' && a.status !== 'aprobada'
  );

  const myActivities = activeCoordinator
    ? activities.filter(
        (a) =>
          a.coordinatorId === activeCoordinator.id ||
          a.orgId === activeCoordinator.orgId
      )
    : [];

  const handleAdminSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    const res = loginAsAdmin(adminCodeInput);
    if (!res.ok) setAuthError(res.error);
    else setAdminCodeInput('');
  };

  const handleCoordLoginSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    const res = loginAsCoordinator(coordEmailInput, coordPassInput);
    if (!res.ok) setAuthError(res.error);
  };

  const handleApplySubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    if (
      !applyForm.name.trim() ||
      !applyForm.orgName.trim() ||
      !applyForm.email.trim() ||
      applyForm.accessCode.trim().length < 4
    ) {
      setAuthError('Completa tu nombre, organización, correo y una clave personal (mínimo 4 caracteres).');
      return;
    }
    const res = applyAsCoordinator(applyForm);
    if (!res.ok) setAuthError(res.error);
  };

  const handleCreateActivity = (e) => {
    e.preventDefault();
    setCoordError('');
    if (activityForm.title.trim().length < 5 || activityForm.description.trim().length < 15) {
      setCoordError('Ingresa un título y una descripción clara de la actividad solidaria.');
      return;
    }
    if (!activityForm.location.trim()) {
      setCoordError('Especifica el lugar o cuenca donde se realizará la actividad.');
      return;
    }

    const res = createActivity(activityForm);
    if (!res.ok) {
      setCoordError(res.error);
      return;
    }

    setCoordNotice(
      `Actividad "${res.activity.title}" enviada a revisión. Se publicará al público en cuanto la Administradora de la web la apruebe.`
    );
    setActivityForm({
      title: '',
      topic: PROBLEM_TOPICS[0],
      date: '2026-12-20',
      time: '09:00 AM',
      location: '',
      modality: 'Presencial abierta a ciudadanos',
      slots: 30,
      imageKey: 'belen',
      description: '',
    });
    setTimeout(() => setCoordNotice(''), 6500);
  };

  const handleChangeAdminSecret = (e) => {
    e.preventDefault();
    const res = updateAdminSecret(secretForm.current, secretForm.next);
    if (!res.ok) {
      setSecretMsg(res.error);
      return;
    }
    setSecretForm({ current: '', next: '' });
    setSecretMsg('✓ Clave privada de Administradora actualizada correctamente.');
    setTimeout(() => setSecretMsg(''), 4500);
  };

  const statusLabel = (st) => {
    if (st === 'aprobado' || st === 'aprobada') return 'Aprobado / Publicada';
    if (st === 'pendiente') return 'Pendiente Aprobación Admin';
    if (st === 'pausada') return 'Pausada';
    return 'Rechazado';
  };

  return (
    <div
      className="story-fullscreen-backdrop"
      onClick={closeCmsPortal}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cms-portal-title"
    >
      <div
        className="story-fullscreen-window cms-portal-window"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="story-window-topbar">
          <div className="story-window-meta">
            <span className="hud-coord-pill">
              {cmsSession.role === 'admin' || authMode === 'admin'
                ? 'ADMINISTRACIÓN GENERAL · CREADORA WEB'
                : 'PORTAL DE VOCEROS Y COORDINADORES'}
            </span>
            {cmsSession.role === 'admin' && (
              <span className="citizen-story-badge">✓ Sesión Única de Administradora</span>
            )}
            {cmsSession.role === 'coordinator' && activeCoordinator && (
              <span className="citizen-story-badge">
                Vocero/a: {activeCoordinator.name} ({statusLabel(activeCoordinator.status)})
              </span>
            )}
          </div>

          <button
            type="button"
            className="story-window-close-btn"
            onClick={closeCmsPortal}
            aria-label="Cerrar panel"
          >
            <IconX size={18} />
            <span>Cerrar</span>
          </button>
        </div>

        {/* Scrollable CMS Body */}
        <div className="story-window-scroll-body">
          <div className="story-window-content cms-portal-body">
            {/* =========================
                VIEW 1: GUEST AUTH GATE
               ========================= */}
            {cmsSession.role === 'guest' && (
              <div className="cms-auth-view">
                {authMode === 'coordinator' ? (
                  <>
                    <h2 id="cms-portal-title" className="featured-title">
                      Portal para Voceros y Coordinadores de Organizaciones
                    </h2>
                    <p className="story-composer-intro">
                      Si eres vocero o coordinador de un colectivo juvenil o voluntariado en Loreto,
                      inicia sesión o postula tu organización para enviar actividades solidarias.{' '}
                      <strong>Cada vocero y cada actividad requieren aprobación de la Administradora de la web</strong> antes de hacerse públicos.
                    </p>

                    {authError && (
                      <div className="story-form-error" role="alert">
                        {authError}
                      </div>
                    )}

                    <div className="cms-auth-card">
                      <div className="cms-submode-row">
                        <button
                          type="button"
                          className={`cms-submode-btn ${coordAuthMode === 'login' ? 'active' : ''}`}
                          onClick={() => {
                            setAuthError('');
                            setCoordAuthMode('login');
                          }}
                        >
                          Ingresar como Vocero / Coordinador
                        </button>
                        <button
                          type="button"
                          className={`cms-submode-btn ${coordAuthMode === 'apply' ? 'active' : ''}`}
                          onClick={() => {
                            setAuthError('');
                            setCoordAuthMode('apply');
                          }}
                        >
                          + Postular Colectivo y Solicitar Cuenta
                        </button>
                      </div>

                      {coordAuthMode === 'login' ? (
                        <>
                          <form onSubmit={handleCoordLoginSubmit} className="cms-login-form">
                            <div className="form-grid-two">
                              <div className="form-group">
                                <label>Correo de tu organización / vocero *</label>
                                <input
                                  type="email"
                                  className="form-control"
                                  placeholder="correo@organizacion.pe"
                                  value={coordEmailInput}
                                  onChange={(e) => setCoordEmailInput(e.target.value)}
                                  required
                                />
                              </div>
                              <div className="form-group">
                                <label>Tu clave de acceso *</label>
                                <input
                                  type="password"
                                  className="form-control"
                                  placeholder="••••••••"
                                  value={coordPassInput}
                                  onChange={(e) => setCoordPassInput(e.target.value)}
                                  required
                                />
                              </div>
                            </div>
                            <button type="submit" className="btn btn-primary btn-sm">
                              Ingresar a mi Panel de Vocero
                            </button>
                          </form>

                          <div className="cms-demo-accounts">
                            <span className="cms-demo-title">
                              Prueba rápida de cuentas de ejemplo de voceros:
                            </span>
                            <div className="cms-demo-chips">
                              {coordinators.slice(0, 4).map((c) => (
                                <button
                                  key={c.id}
                                  type="button"
                                  className="cms-demo-chip"
                                  onClick={() => quickLoginCoordinator(c.id)}
                                >
                                  <strong>{c.name}</strong>
                                  <small>
                                    {c.orgName} •{' '}
                                    <em className={`status-txt ${c.status}`}>{statusLabel(c.status)}</em>
                                  </small>
                                </button>
                              ))}
                            </div>
                          </div>
                        </>
                      ) : (
                        <form onSubmit={handleApplySubmit} className="cms-login-form">
                          <div className="form-grid-two">
                            <div className="form-group">
                              <label>Nombre del Vocero / Coordinador(a) *</label>
                              <input
                                type="text"
                                className="form-control"
                                value={applyForm.name}
                                onChange={(e) =>
                                  setApplyForm((p) => ({ ...p, name: e.target.value }))
                                }
                                required
                              />
                            </div>
                            <div className="form-group">
                              <label>Nombre de la Organización Juvenil / Voluntariado *</label>
                              <input
                                type="text"
                                className="form-control"
                                value={applyForm.orgName}
                                onChange={(e) =>
                                  setApplyForm((p) => ({ ...p, orgName: e.target.value }))
                                }
                                required
                              />
                            </div>
                            <div className="form-group">
                              <label>Correo electrónico *</label>
                              <input
                                type="email"
                                className="form-control"
                                value={applyForm.email}
                                onChange={(e) =>
                                  setApplyForm((p) => ({ ...p, email: e.target.value }))
                                }
                                required
                              />
                            </div>
                            <div className="form-group">
                              <label>Teléfono / WhatsApp *</label>
                              <input
                                type="tel"
                                className="form-control"
                                value={applyForm.phone}
                                onChange={(e) =>
                                  setApplyForm((p) => ({ ...p, phone: e.target.value }))
                                }
                                required
                              />
                            </div>
                            <div className="form-group">
                              <label>Provincia / Cuenca en Loreto</label>
                              <input
                                type="text"
                                className="form-control"
                                value={applyForm.province}
                                onChange={(e) =>
                                  setApplyForm((p) => ({ ...p, province: e.target.value }))
                                }
                              />
                            </div>
                            <div className="form-group">
                              <label>Línea Principal de Sensibilización *</label>
                              <select
                                className="form-control"
                                value={applyForm.focusArea}
                                onChange={(e) =>
                                  setApplyForm((p) => ({ ...p, focusArea: e.target.value }))
                                }
                                required
                              >
                                {SENSITIZATION_LINE_GROUPS.map((grp) => (
                                  <optgroup key={grp.group} label={grp.group}>
                                    {grp.items.map((item) => (
                                      <option key={item} value={item}>
                                        {item}
                                      </option>
                                    ))}
                                  </optgroup>
                                ))}
                              </select>
                            </div>
                            <div className="form-group">
                              <label>Crea tu clave personal *</label>
                              <input
                                type="password"
                                className="form-control"
                                placeholder="Mínimo 4 caracteres"
                                value={applyForm.accessCode}
                                onChange={(e) =>
                                  setApplyForm((p) => ({ ...p, accessCode: e.target.value }))
                                }
                                required
                              />
                            </div>
                            <div className="form-group full-width">
                              <label>Actividades que desean proponer a la comunidad</label>
                              <textarea
                                rows={2}
                                className="form-control"
                                placeholder="Charlas de prevención, entrega de agua segura, asesoría..."
                                value={applyForm.description}
                                onChange={(e) =>
                                  setApplyForm((p) => ({ ...p, description: e.target.value }))
                                }
                              />
                            </div>
                          </div>
                          <button type="submit" className="btn btn-primary btn-sm">
                            Enviar Solicitud para Aprobación de la Admin
                          </button>
                        </form>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <h2 id="cms-portal-title" className="featured-title">
                      Acceso Privado — Administradora y Creadora de la Web
                    </h2>
                    <p className="story-composer-intro">
                      Área reservada exclusivamente para la creadora y administradora de <strong>Amazonía Loretana con Derechos</strong>. Desde aquí aceptas voceros, apruebas actividades solidarias y gestionas toda la plataforma.
                    </p>

                    {authError && (
                      <div className="story-form-error" role="alert">
                        {authError}
                      </div>
                    )}

                    <div className="cms-auth-card">
                      <form onSubmit={handleAdminSubmit} className="cms-login-form">
                        <div className="form-group">
                          <label htmlFor="admin-key-input">Clave privada de Administradora *</label>
                          <input
                            id="admin-key-input"
                            type="password"
                            className="form-control"
                            placeholder="Ingresa tu clave privada de creadora"
                            value={adminCodeInput}
                            onChange={(e) => setAdminCodeInput(e.target.value)}
                            required
                          />
                        </div>
                        <div className="cms-admin-login-btns">
                          <button type="submit" className="btn btn-primary btn-sm">
                            <IconShield size={15} /> Entrar como Administradora
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => {
                              setAuthError('');
                              setAuthMode('coordinator');
                            }}
                          >
                            Volver al Portal de Voceros
                          </button>
                        </div>
                      </form>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* =========================
                VIEW 2: VOCERO / COORDINATOR PANEL
               ========================= */}
            {cmsSession.role === 'coordinator' && activeCoordinator && (
              <div className="cms-dashboard-view">
                <div className="cms-dashboard-header">
                  <div>
                    <span className={`cms-status-pill ${activeCoordinator.status}`}>
                      Estado de tu cuenta: {statusLabel(activeCoordinator.status)}
                    </span>
                    <h2 id="cms-portal-title" className="featured-title">
                      {activeCoordinator.orgName}
                    </h2>
                    <p className="cms-sub-line">
                      Vocero/Coordinador(a): <strong>{activeCoordinator.name}</strong> •{' '}
                      {activeCoordinator.province} • {activeCoordinator.email}
                    </p>
                  </div>
                </div>

                {activeCoordinator.status !== 'aprobado' ? (
                  <div className="cms-pending-lock-box">
                    <IconAlertCircle size={26} />
                    <div>
                      <h3>
                        {activeCoordinator.status === 'pendiente'
                          ? 'Cuenta en revisión por la Administradora de la página'
                          : 'Solicitud rechazada o suspendida por la Administradora'}
                      </h3>
                      <p>
                        Tu organización ya quedó registrada, pero únicamente la <strong>Administradora / Creadora de la web</strong> puede aceptar voceros y coordinadores para habilitar la publicación de actividades solidarias.
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    {coordNotice && (
                      <div className="stories-publish-toast" role="status">
                        <IconCheckCircle2 size={18} />
                        <span>{coordNotice}</span>
                      </div>
                    )}

                    {/* Propose / Send Solidarity Activity for Admin Approval */}
                    <div className="cms-panel-card">
                      <h3>
                        <IconSparkles size={18} /> Enviar Actividad Solidaria (Con Aprobación de la Admin)
                      </h3>
                      <p className="cms-card-hint">
                        Al enviar tu actividad, pasará primero a revisión de la <strong>Administradora de la web</strong>. Una vez aprobada, aparecerá al público para que ciudadanos sin voluntariado se sumen.
                      </p>

                      {coordError && (
                        <div className="story-form-error" role="alert">
                          {coordError}
                        </div>
                      )}

                      <form onSubmit={handleCreateActivity}>
                        <div className="form-grid-two">
                          <div className="form-group full-width">
                            <label>Título de la Actividad Solidaria *</label>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Ej. Taller de Prevención Escolar y Agua Segura en Nanay"
                              value={activityForm.title}
                              onChange={(e) =>
                                setActivityForm((p) => ({ ...p, title: e.target.value }))
                              }
                              required
                            />
                          </div>

                          <div className="form-group">
                            <label>Problemática vinculada *</label>
                            <select
                              className="form-control"
                              value={activityForm.topic}
                              onChange={(e) =>
                                setActivityForm((p) => ({ ...p, topic: e.target.value }))
                              }
                            >
                              {PROBLEM_TOPICS.map((t) => (
                                <option key={t} value={t}>{t}</option>
                              ))}
                            </select>
                          </div>

                          <div className="form-group">
                            <label>Lugar / Cuenca / Dirección exacta *</label>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Ej. Plaza Bolognesi, Iquitos / Puerto de Nauta"
                              value={activityForm.location}
                              onChange={(e) =>
                                setActivityForm((p) => ({ ...p, location: e.target.value }))
                              }
                              required
                            />
                          </div>

                          <div className="form-group">
                            <label>Fecha</label>
                            <input
                              type="date"
                              className="form-control"
                              value={activityForm.date}
                              onChange={(e) =>
                                setActivityForm((p) => ({ ...p, date: e.target.value }))
                              }
                            />
                          </div>

                          <div className="form-group">
                            <label>Hora</label>
                            <input
                              type="text"
                              className="form-control"
                              value={activityForm.time}
                              onChange={(e) =>
                                setActivityForm((p) => ({ ...p, time: e.target.value }))
                              }
                            />
                          </div>

                          <div className="form-group">
                            <label>Modalidad</label>
                            <input
                              type="text"
                              className="form-control"
                              value={activityForm.modality}
                              onChange={(e) =>
                                setActivityForm((p) => ({ ...p, modality: e.target.value }))
                              }
                            />
                          </div>

                          <div className="form-group">
                            <label>Cupo ciudadano</label>
                            <input
                              type="number"
                              min={5}
                              max={500}
                              className="form-control"
                              value={activityForm.slots}
                              onChange={(e) =>
                                setActivityForm((p) => ({ ...p, slots: e.target.value }))
                              }
                            />
                          </div>

                          <div className="form-group full-width">
                            <label>Descripción y cómo pueden sumarse los ciudadanos *</label>
                            <textarea
                              rows={3}
                              className="form-control"
                              placeholder="Explica cómo ayudará la actividad a enfrentar la problemática y cómo puede apoyar cualquier ciudadano..."
                              value={activityForm.description}
                              onChange={(e) =>
                                setActivityForm((p) => ({ ...p, description: e.target.value }))
                              }
                              required
                            />
                          </div>
                        </div>

                        <div className="form-group full-width" style={{ marginTop: '10px' }}>
                          <label>Fotografía real de contexto</label>
                          <div className="story-photo-picker">
                            {PHOTO_OPTIONS.map((p) => (
                              <button
                                key={p.key}
                                type="button"
                                className={`story-photo-choice ${activityForm.imageKey === p.key ? 'active' : ''}`}
                                onClick={() =>
                                  setActivityForm((prev) => ({ ...prev, imageKey: p.key }))
                                }
                              >
                                <img src={p.src} alt={p.label} />
                                <span>{p.label}</span>
                              </button>
                            ))}
                          </div>
                        </div>

                        <div style={{ marginTop: '14px' }}>
                          <button type="submit" className="btn btn-primary btn-sm">
                            Enviar Actividad para Aprobación
                          </button>
                        </div>
                      </form>
                    </div>

                    {/* Organization Activities & Citizen Signups */}
                    <div className="cms-panel-card">
                      <h3>Actividades de tu Organización ({myActivities.length})</h3>
                      {myActivities.length === 0 ? (
                        <p className="cms-empty-note">Aún no has enviado actividades solidarias.</p>
                      ) : (
                        <div className="cms-items-stack">
                          {myActivities.map((act) => {
                            const participants = activitySignups.filter(
                              (s) => s.activityId === act.id
                            );
                            const isExpanded = expandedActivityId === act.id;
                            return (
                              <div key={act.id} className="cms-manage-row">
                                <div className="cms-manage-main">
                                  <div className="cms-row-badges">
                                    <span className={`cms-status-pill ${act.status}`}>
                                      {statusLabel(act.status)}
                                    </span>
                                    <span className="story-tab-badge">{act.topic}</span>
                                  </div>
                                  <strong>{act.title}</strong>
                                  <small>
                                    📅 {act.date} · {act.time} | 📍 {act.location} | 👥 {participants.length}/{act.slots} inscritos
                                  </small>
                                </div>

                                <div className="cms-manage-actions">
                                  {act.status === 'aprobada' && (
                                    <button
                                      type="button"
                                      className="btn btn-outline btn-sm"
                                      onClick={() =>
                                        setExpandedActivityId(isExpanded ? null : act.id)
                                      }
                                    >
                                      {isExpanded ? 'Ocultar inscritos' : `Ver inscritos (${participants.length})`}
                                    </button>
                                  )}
                                  {act.status === 'aprobada' && (
                                    <button
                                      type="button"
                                      className="btn btn-outline btn-sm"
                                      onClick={() => updateActivityStatus(act.id, 'pausada')}
                                    >
                                      Pausar
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    className="btn btn-sm story-delete-citizen-btn"
                                    onClick={() => deleteActivity(act.id)}
                                  >
                                    Retirar
                                  </button>
                                </div>

                                {isExpanded && (
                                  <div className="cms-participants-drawer">
                                    {participants.length === 0 ? (
                                      <p>Aún no hay ciudadanos independientes inscritos en esta jornada.</p>
                                    ) : (
                                      <ul>
                                        {participants.map((p) => (
                                          <li key={p.id}>
                                            <strong>{p.fullName}</strong> ({p.district}) —{' '}
                                            <span>{p.contact}</span>
                                            {p.note && <small> · "{p.note}"</small>}
                                          </li>
                                        ))}
                                      </ul>
                                    )}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* =========================
                VIEW 3: CREATOR / ADMIN DASHBOARD
               ========================= */}
            {cmsSession.role === 'admin' && (
              <div className="cms-dashboard-view">
                <div className="cms-dashboard-header">
                  <div>
                    <span className="cms-status-pill aprobado">
                      <IconShield size={13} /> ADMINISTRADORA ÚNICA DE LA PLATAFORMA
                    </span>
                    <h2 id="cms-portal-title" className="featured-title">
                      Control General — Creadora de Amazonía Loretana
                    </h2>
                  </div>
                </div>

                {/* Admin Metrics Strip */}
                <div className="cms-metrics-strip">
                  <div className={`cms-metric-box ${pendingCoords.length > 0 ? 'highlight' : ''}`}>
                    <strong>{pendingCoords.length}</strong>
                    <span>Voceros por aceptar</span>
                  </div>
                  <div className={`cms-metric-box ${pendingActivities.length > 0 ? 'highlight' : ''}`}>
                    <strong>{pendingActivities.length}</strong>
                    <span>Actividades por aprobar</span>
                  </div>
                  <div className="cms-metric-box">
                    <strong>{publishedActivities.length}</strong>
                    <span>Actividades públicas</span>
                  </div>
                  <div className="cms-metric-box">
                    <strong>{activitySignups.length}</strong>
                    <span>Ciudadanos sumados</span>
                  </div>
                  <div className="cms-metric-box">
                    <strong>{citizenStories.length}</strong>
                    <span>Historias ciudadanas</span>
                  </div>
                </div>

                {/* Admin Tabs */}
                <div className="cms-admin-tabs">
                  <button
                    type="button"
                    className={`cms-admin-tab ${adminTab === 'actividades' ? 'active' : ''}`}
                    onClick={() => setAdminTab('actividades')}
                  >
                    Actividades {pendingActivities.length > 0 && `(${pendingActivities.length} por aprobar)`}
                  </button>
                  <button
                    type="button"
                    className={`cms-admin-tab ${adminTab === 'coordinadores' ? 'active' : ''}`}
                    onClick={() => setAdminTab('coordinadores')}
                  >
                    Voceros y Orgs {pendingCoords.length > 0 && `(${pendingCoords.length} pend.)`}
                  </button>
                  <button
                    type="button"
                    className={`cms-admin-tab ${adminTab === 'contenidos' ? 'active' : ''}`}
                    onClick={() => setAdminTab('contenidos')}
                  >
                    Historias y Propuestas
                  </button>
                  <button
                    type="button"
                    className={`cms-admin-tab ${adminTab === 'pagina' ? 'active' : ''}`}
                    onClick={() => setAdminTab('pagina')}
                  >
                    Control de la Web y Clave
                  </button>
                </div>

                {/* ADMIN TAB 1: ACTIVIDADES POR APROBAR Y PUBLICADAS */}
                {adminTab === 'actividades' && (
                  <div className="cms-admin-tab-body">
                    {pendingActivities.length > 0 && (
                      <div className="cms-panel-card urgent-queue">
                        <h3>Actividades de Voceros Esperando tu Aprobación ({pendingActivities.length})</h3>
                        <div className="cms-items-stack">
                          {pendingActivities.map((act) => (
                            <div key={act.id} className="cms-manage-row">
                              <div className="cms-manage-main">
                                <div className="cms-row-badges">
                                  <span className="cms-status-pill pendiente">Requiere tu aprobación</span>
                                  <span className="story-tab-badge">{act.topic}</span>
                                </div>
                                <strong>{act.title}</strong>
                                <small>
                                  Vocero/Org: <strong>{act.coordinatorName}</strong> ({act.orgName}) • 📅 {act.date} • 📍 {act.location}
                                </small>
                                <small>{act.description}</small>
                              </div>
                              <div className="cms-manage-actions">
                                <button
                                  type="button"
                                  className="btn btn-primary btn-sm"
                                  onClick={() => updateActivityStatus(act.id, 'aprobada')}
                                >
                                  ✓ Aprobar y Publicar
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-sm story-delete-citizen-btn"
                                  onClick={() => updateActivityStatus(act.id, 'rechazada')}
                                >
                                  Rechazar
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="cms-panel-card">
                      <h3>Actividades Publicadas y Otras ({publishedActivities.length + otherActivities.length})</h3>
                      <div className="cms-items-stack">
                        {[...publishedActivities, ...otherActivities].map((act) => {
                          const count = activitySignups.filter((s) => s.activityId === act.id).length;
                          return (
                            <div key={act.id} className="cms-manage-row">
                              <div className="cms-manage-main">
                                <div className="cms-row-badges">
                                  <span className={`cms-status-pill ${act.status}`}>
                                    {statusLabel(act.status)}
                                  </span>
                                  {act.featured && (
                                    <span className="citizen-story-badge">★ Destacada</span>
                                  )}
                                </div>
                                <strong>{act.title}</strong>
                                <small>
                                  {act.orgName} ({act.coordinatorName}) • {act.date} • 👥 {count}/{act.slots} ciudadanos sumados
                                </small>
                              </div>
                              <div className="cms-manage-actions">
                                <button
                                  type="button"
                                  className="btn btn-outline btn-sm"
                                  onClick={() => toggleActivityFeatured(act.id)}
                                >
                                  {act.featured ? 'Quitar ★' : 'Destacar ★'}
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-outline btn-sm"
                                  onClick={() =>
                                    updateActivityStatus(
                                      act.id,
                                      act.status === 'aprobada' ? 'pausada' : 'aprobada'
                                    )
                                  }
                                >
                                  {act.status === 'aprobada' ? 'Ocultar / Pausar' : 'Aprobar'}
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-sm story-delete-citizen-btn"
                                  onClick={() => deleteActivity(act.id)}
                                >
                                  Eliminar
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* ADMIN TAB 2: VOCEROS / COORDINADORES & ORGS */}
                {adminTab === 'coordinadores' && (
                  <div className="cms-admin-tab-body">
                    {pendingCoords.length > 0 && (
                      <div className="cms-panel-card urgent-queue">
                        <h3>Solicitudes de Voceros / Coordinadores por Aceptar ({pendingCoords.length})</h3>
                        <div className="cms-items-stack">
                          {pendingCoords.map((c) => (
                            <div key={c.id} className="cms-manage-row">
                              <div className="cms-manage-main">
                                <span className="cms-status-pill pendiente">Pendiente de tu aceptación</span>
                                <strong>{c.name} — {c.orgName}</strong>
                                <small>
                                  {c.province} • {c.email} • {c.phone}
                                </small>
                              </div>
                              <div className="cms-manage-actions">
                                <button
                                  type="button"
                                  className="btn btn-primary btn-sm"
                                  onClick={() => updateCoordinatorStatus(c.id, 'aprobado')}
                                >
                                  ✓ Aceptar Vocero
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-sm story-delete-citizen-btn"
                                  onClick={() => updateCoordinatorStatus(c.id, 'rechazado')}
                                >
                                  Rechazar
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="cms-panel-card">
                      <h3>Voceros / Coordinadores Aprobados y Otros ({approvedCoords.length + otherCoords.length})</h3>
                      <div className="cms-items-stack">
                        {[...approvedCoords, ...otherCoords].map((c) => (
                          <div key={c.id} className="cms-manage-row">
                            <div className="cms-manage-main">
                              <span className={`cms-status-pill ${c.status}`}>{statusLabel(c.status)}</span>
                              <strong>{c.name} — {c.orgName}</strong>
                              <small>{c.province} • {c.email}</small>
                            </div>
                            <div className="cms-manage-actions">
                              {c.status !== 'aprobado' ? (
                                <button
                                  type="button"
                                  className="btn btn-primary btn-sm"
                                  onClick={() => updateCoordinatorStatus(c.id, 'aprobado')}
                                >
                                  Aprobar
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  className="btn btn-outline btn-sm"
                                  onClick={() => updateCoordinatorStatus(c.id, 'rechazado')}
                                >
                                  Suspender
                                </button>
                              )}
                              <button
                                type="button"
                                className="btn btn-sm story-delete-citizen-btn"
                                onClick={() => deleteCoordinator(c.id)}
                              >
                                Eliminar
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="cms-panel-card">
                      <h3>Directorio de Organizaciones ({organizations.length})</h3>
                      <div className="cms-items-stack">
                        {organizations.map((org) => (
                          <div key={org.id} className="cms-manage-row">
                            <div className="cms-manage-main">
                              <span className={`cms-status-pill ${org.status || 'aprobado'}`}>
                                {org.verified ? 'Verificado' : 'Pendiente'}
                              </span>
                              <strong>{org.name}</strong>
                              <small>{org.leader} • {org.province} • {org.membersCount} activistas</small>
                            </div>
                            <div className="cms-manage-actions">
                              {!org.verified && (
                                <button
                                  type="button"
                                  className="btn btn-primary btn-sm"
                                  onClick={() => approveOrganizationDirect(org.id)}
                                >
                                  Verificar Org
                                </button>
                              )}
                              <button
                                type="button"
                                className="btn btn-sm story-delete-citizen-btn"
                                onClick={() => deleteOrganization(org.id)}
                              >
                                Eliminar Org
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* ADMIN TAB 3: HISTORIAS & PROPUESTAS */}
                {adminTab === 'contenidos' && (
                  <div className="cms-admin-tab-body">
                    <div className="cms-panel-card">
                      <h3>Historias Ciudadanas Publicadas ({citizenStories.length})</h3>
                      {citizenStories.length === 0 ? (
                        <p className="cms-empty-note">
                          Aún no hay relatos publicados por ciudadanos desde la sección #historias.
                        </p>
                      ) : (
                        <div className="cms-items-stack">
                          {citizenStories.map((st) => (
                            <div key={st.id} className="cms-manage-row">
                              <div className="cms-manage-main">
                                <span className="story-tab-badge">{st.theme}</span>
                                <strong>{st.title}</strong>
                                <small>{st.author} • {st.community}</small>
                              </div>
                              <div className="cms-manage-actions">
                                <button
                                  type="button"
                                  className="btn btn-sm story-delete-citizen-btn"
                                  onClick={() => deleteCitizenStory(st.id)}
                                >
                                  Eliminar relato
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="cms-panel-card">
                      <h3>Propuestas en Plataforma ({proposals.length})</h3>
                      <div className="cms-items-stack">
                        {proposals.map((prop) => (
                          <div key={prop.id} className="cms-manage-row">
                            <div className="cms-manage-main">
                              <span className="story-tab-badge">{prop.pillar}</span>
                              <strong>{prop.title}</strong>
                              <small>{prop.votes} respaldos ciudadanos</small>
                            </div>
                            <div className="cms-manage-actions">
                              <button
                                type="button"
                                className="btn btn-sm story-delete-citizen-btn"
                                onClick={() => deleteProposal(prop.id)}
                              >
                                Eliminar
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* ADMIN TAB 4: CONTROL DE LA WEB Y CLAVE PRIVADA */}
                {adminTab === 'pagina' && (
                  <div className="cms-admin-tab-body">
                    <div className="cms-panel-card">
                      <h3>Textos y Aviso Global de Portada</h3>
                      <label className="story-anon-toggle">
                        <input
                          type="checkbox"
                          checked={siteConfig.announcementEnabled}
                          onChange={(e) =>
                            updateSiteConfig({ announcementEnabled: e.target.checked })
                          }
                        />
                        <span>
                          <strong>Mostrar cintillo de aviso ciudadano en portada</strong>
                        </span>
                      </label>

                      <div className="form-group">
                        <label>Texto del aviso superior</label>
                        <input
                          type="text"
                          className="form-control"
                          value={siteConfig.announcementText}
                          onChange={(e) =>
                            updateSiteConfig({ announcementText: e.target.value })
                          }
                        />
                      </div>

                      <div className="form-group" style={{ marginTop: '12px' }}>
                        <label>Etiqueta principal del Hero</label>
                        <input
                          type="text"
                          className="form-control"
                          value={siteConfig.heroBadge}
                          onChange={(e) => updateSiteConfig({ heroBadge: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="cms-panel-card">
                      <h3>Visibilidad de Secciones de la Página Web</h3>
                      <p className="cms-card-hint">
                        Activa o desactiva cualquier módulo completo de la web en tiempo real.
                      </p>
                      <div className="cms-sections-toggles">
                        {SECTION_LABELS.map((sec) => {
                          const isVisible = siteConfig.visibleSections[sec.key] !== false;
                          return (
                            <label key={sec.key} className="cms-section-toggle-item">
                              <input
                                type="checkbox"
                                checked={isVisible}
                                onChange={() => toggleSectionVisibility(sec.key)}
                              />
                              <span>{sec.label}</span>
                            </label>
                          );
                        })}
                      </div>

                      <div style={{ marginTop: '14px' }}>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={resetSiteConfig}
                        >
                          Restaurar configuración de fábrica
                        </button>
                      </div>
                    </div>

                    <div className="cms-panel-card">
                      <h3>Cambiar Clave Privada de Administradora</h3>
                      {secretMsg && <p className="cms-card-hint">{secretMsg}</p>}
                      <form onSubmit={handleChangeAdminSecret} className="form-grid-two">
                        <div className="form-group">
                          <label>Clave actual</label>
                          <input
                            type="password"
                            className="form-control"
                            value={secretForm.current}
                            onChange={(e) =>
                              setSecretForm((p) => ({ ...p, current: e.target.value }))
                            }
                            required
                          />
                        </div>
                        <div className="form-group">
                          <label>Nueva clave privada</label>
                          <input
                            type="password"
                            className="form-control"
                            placeholder="Mínimo 6 caracteres"
                            value={secretForm.next}
                            onChange={(e) =>
                              setSecretForm((p) => ({ ...p, next: e.target.value }))
                            }
                            required
                          />
                        </div>
                        <div className="form-group full-width">
                          <button type="submit" className="btn btn-primary btn-sm">
                            Actualizar Clave Privada
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="story-window-footer">
          <div className="story-window-switchers">
            {cmsSession.role === 'guest' ? (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  setAuthError('');
                  setAuthMode(authMode === 'admin' ? 'coordinator' : 'admin');
                }}
              >
                {authMode === 'admin' ? '← Portal de Voceros' : '🔒 Acceso Creadora / Admin'}
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={logoutCms}
              >
                Cerrar sesión ({cmsSession.role === 'admin' ? 'Administradora' : 'Vocero/a'})
              </button>
            )}
          </div>
          <div className="story-window-actions">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={closeCmsPortal}
            >
              Volver a la página
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
