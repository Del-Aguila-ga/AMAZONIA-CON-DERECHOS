import React, { useState, useEffect } from 'react';
import {
  useCms,
  PROBLEM_TOPICS,
  ADMIN_ACCESS_CODE,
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
  IconUsers,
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
    closeCmsPortal,
    loginAsAdmin,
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

  const [authRoleTab, setAuthRoleTab] = useState('coordinator'); // 'coordinator' | 'admin'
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
    focusArea: 'Sensibilización en Derechos Humanos y Ley 30364',
    accessCode: 'loreto2026',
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

  // Admin tabs
  const [adminTab, setAdminTab] = useState('coordinadores'); // 'coordinadores' | 'actividades' | 'contenidos' | 'pagina'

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
    if (!applyForm.name.trim() || !applyForm.orgName.trim() || !applyForm.email.trim()) {
      setAuthError('Completa tu nombre, nombre de la organización y correo.');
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

    setCoordNotice(`Actividad "${res.activity.title}" publicada en la sección pública.`);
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
    setTimeout(() => setCoordNotice(''), 5000);
  };

  const statusLabel = (st) => {
    if (st === 'aprobado' || st === 'aprobada') return 'Aprobado';
    if (st === 'pendiente') return 'Pendiente Admin';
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
            <span className="hud-coord-pill">CMS POR ROLES · AMAZONÍA LORETANA</span>
            {cmsSession.role === 'admin' && (
              <span className="citizen-story-badge">Rol: Administrador General</span>
            )}
            {cmsSession.role === 'coordinator' && activeCoordinator && (
              <span className="citizen-story-badge">
                Coordinador: {activeCoordinator.name} ({statusLabel(activeCoordinator.status)})
              </span>
            )}
          </div>

          <button
            type="button"
            className="story-window-close-btn"
            onClick={closeCmsPortal}
            aria-label="Cerrar panel CMS"
          >
            <IconX size={18} />
            <span>Cerrar</span>
          </button>
        </div>

        {/* Scrollable CMS Body */}
        <div className="story-window-scroll-body">
          <div className="story-window-content cms-portal-body">
            {/* =========================
                VIEW 1: AUTH / ROLE GATE
               ========================= */}
            {cmsSession.role === 'guest' && (
              <div className="cms-auth-view">
                <h2 id="cms-portal-title" className="featured-title">
                  Portal CMS: Coordinadores y Administración
                </h2>
                <p className="story-composer-intro">
                  Elige tu rol para gestionar la plataforma. Los <strong>Coordinadores</strong> aprobados
                  publican actividades solidarias donde cualquier ciudadano puede sumarse; el <strong>Administrador</strong> aprueba coordinadores y controla toda la web.
                </p>

                <div className="cms-role-selector-tabs">
                  <button
                    type="button"
                    className={`witness-role-pill ${authRoleTab === 'coordinator' ? 'active' : ''}`}
                    onClick={() => {
                      setAuthError('');
                      setAuthRoleTab('coordinator');
                    }}
                  >
                    👥 Soy Coordinador de Voluntariado
                  </button>
                  <button
                    type="button"
                    className={`witness-role-pill ${authRoleTab === 'admin' ? 'active' : ''}`}
                    onClick={() => {
                      setAuthError('');
                      setAuthRoleTab('admin');
                    }}
                  >
                    🛡️ Soy Administrador (Control Total)
                  </button>
                </div>

                {authError && (
                  <div className="story-form-error" role="alert">
                    {authError}
                  </div>
                )}

                {authRoleTab === 'coordinator' ? (
                  <div className="cms-auth-card">
                    <div className="cms-submode-row">
                      <button
                        type="button"
                        className={`cms-submode-btn ${coordAuthMode === 'login' ? 'active' : ''}`}
                        onClick={() => setCoordAuthMode('login')}
                      >
                        Ingresar con mi Cuenta
                      </button>
                      <button
                        type="button"
                        className={`cms-submode-btn ${coordAuthMode === 'apply' ? 'active' : ''}`}
                        onClick={() => setCoordAuthMode('apply')}
                      >
                        + Postular Colectivo / Coordinador
                      </button>
                    </div>

                    {coordAuthMode === 'login' ? (
                      <>
                        <form onSubmit={handleCoordLoginSubmit} className="cms-login-form">
                          <div className="form-grid-two">
                            <div className="form-group">
                              <label>Correo del Coordinador *</label>
                              <input
                                type="email"
                                className="form-control"
                                placeholder="rejia.loreto@gmail.com"
                                value={coordEmailInput}
                                onChange={(e) => setCoordEmailInput(e.target.value)}
                                required
                              />
                            </div>
                            <div className="form-group">
                              <label>Clave de acceso *</label>
                              <input
                                type="password"
                                className="form-control"
                                placeholder="loreto2026"
                                value={coordPassInput}
                                onChange={(e) => setCoordPassInput(e.target.value)}
                                required
                              />
                            </div>
                          </div>
                          <button type="submit" className="btn btn-primary btn-sm">
                            Entrar como Coordinador
                          </button>
                        </form>

                        <div className="cms-demo-accounts">
                          <span className="cms-demo-title">
                            Acceso rápido para probar roles de coordinador (clave: <code>loreto2026</code>):
                          </span>
                          <div className="cms-demo-chips">
                            {coordinators.map((c) => (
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
                            <label>Tu nombre y apellidos *</label>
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
                            <label>Nombre de tu Organización / Voluntariado *</label>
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
                            <label>Provincia en Loreto</label>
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
                            <label>Crea tu clave de acceso *</label>
                            <input
                              type="text"
                              className="form-control"
                              value={applyForm.accessCode}
                              onChange={(e) =>
                                setApplyForm((p) => ({ ...p, accessCode: e.target.value }))
                              }
                              required
                            />
                          </div>
                          <div className="form-group full-width">
                            <label>¿Qué actividades solidarias desean publicar?</label>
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
                          Enviar Solicitud al Administrador
                        </button>
                      </form>
                    )}
                  </div>
                ) : (
                  <div className="cms-auth-card">
                    <form onSubmit={handleAdminSubmit} className="cms-login-form">
                      <div className="form-group">
                        <label htmlFor="admin-key-input">Clave de Administrador General *</label>
                        <input
                          id="admin-key-input"
                          type="password"
                          className="form-control"
                          placeholder={`Ingresa clave (demo: ${ADMIN_ACCESS_CODE})`}
                          value={adminCodeInput}
                          onChange={(e) => setAdminCodeInput(e.target.value)}
                          required
                        />
                      </div>
                      <div className="cms-admin-login-btns">
                        <button type="submit" className="btn btn-primary btn-sm">
                          Entrar al Panel Administrador
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => loginAsAdmin(ADMIN_ACCESS_CODE)}
                        >
                          Acceso Demo Directo ({ADMIN_ACCESS_CODE})
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            )}

            {/* =========================
                VIEW 2: COORDINATOR PANEL
               ========================= */}
            {cmsSession.role === 'coordinator' && activeCoordinator && (
              <div className="cms-dashboard-view">
                <div className="cms-dashboard-header">
                  <div>
                    <span className={`cms-status-pill ${activeCoordinator.status}`}>
                      Estado: {statusLabel(activeCoordinator.status)}
                    </span>
                    <h2 id="cms-portal-title" className="featured-title">
                      {activeCoordinator.orgName}
                    </h2>
                    <p className="cms-sub-line">
                      Coordinador(a): <strong>{activeCoordinator.name}</strong> •{' '}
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
                          ? 'Solicitud pendiente de aprobación por el Administrador'
                          : 'Cuenta suspendida o rechazada por el Administrador'}
                      </h3>
                      <p>
                        Tu organización ya quedó registrada en la base, pero por seguridad infantil y control
                        comunitario necesitas que el <strong>Administrador</strong> acepte tu cuenta de coordinador
                        para poder publicar actividades solidarias abiertas al público.
                      </p>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => {
                          logoutCms();
                          setAuthRoleTab('admin');
                        }}
                      >
                        Cambiar a Rol Admin para revisar/aprobar →
                      </button>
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

                    {/* Create Activity Form */}
                    <div className="cms-panel-card">
                      <h3>
                        <IconSparkles size={18} /> Publicar Nueva Actividad Solidaria Abierta
                      </h3>
                      <p className="cms-card-hint">
                        Relaciona la jornada con una problemática de la web. Los ciudadanos sin voluntariado podrán sumarse al instante.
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
                            <label>Descripción y qué harán los voluntarios ciudadanos *</label>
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
                            Publicar Actividad Solidaria
                          </button>
                        </div>
                      </form>
                    </div>

                    {/* Coordinator's Published Activities & Citizen Participants */}
                    <div className="cms-panel-card">
                      <h3>Actividades de tu Organización ({myActivities.length})</h3>
                      {myActivities.length === 0 ? (
                        <p className="cms-empty-note">Aún no publicas actividades solidarias.</p>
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
                                  <button
                                    type="button"
                                    className="btn btn-outline btn-sm"
                                    onClick={() =>
                                      setExpandedActivityId(isExpanded ? null : act.id)
                                    }
                                  >
                                    {isExpanded ? 'Ocultar inscritos' : `Ver inscritos (${participants.length})`}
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
                                    {act.status === 'aprobada' ? 'Pausar' : 'Activar'}
                                  </button>
                                  <button
                                    type="button"
                                    className="btn btn-sm story-delete-citizen-btn"
                                    onClick={() => deleteActivity(act.id)}
                                  >
                                    Eliminar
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
                VIEW 3: ADMIN DASHBOARD
               ========================= */}
            {cmsSession.role === 'admin' && (
              <div className="cms-dashboard-view">
                <div className="cms-dashboard-header">
                  <div>
                    <span className="cms-status-pill aprobado">
                      <IconShield size={13} /> CONTROL TOTAL DEL ADMINISTRADOR
                    </span>
                    <h2 id="cms-portal-title" className="featured-title">
                      Panel Central CMS — Amazonía Loretana
                    </h2>
                  </div>
                </div>

                {/* Admin Metrics Strip */}
                <div className="cms-metrics-strip">
                  <div className="cms-metric-box highlight">
                    <strong>{pendingCoords.length}</strong>
                    <span>Coordinadores por aceptar</span>
                  </div>
                  <div className="cms-metric-box">
                    <strong>{organizations.length}</strong>
                    <span>Organizaciones</span>
                  </div>
                  <div className="cms-metric-box">
                    <strong>{activities.length}</strong>
                    <span>Actividades solidarias</span>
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
                    className={`cms-admin-tab ${adminTab === 'coordinadores' ? 'active' : ''}`}
                    onClick={() => setAdminTab('coordinadores')}
                  >
                    Coordinadores y Orgs {pendingCoords.length > 0 && `(${pendingCoords.length} pend.)`}
                  </button>
                  <button
                    type="button"
                    className={`cms-admin-tab ${adminTab === 'actividades' ? 'active' : ''}`}
                    onClick={() => setAdminTab('actividades')}
                  >
                    Actividades ({activities.length})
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
                    Control de la Web
                  </button>
                </div>

                {/* ADMIN TAB 1: COORDINADORES & ORGS */}
                {adminTab === 'coordinadores' && (
                  <div className="cms-admin-tab-body">
                    {pendingCoords.length > 0 && (
                      <div className="cms-panel-card urgent-queue">
                        <h3>Solicitudes de Coordinadores por Aceptar ({pendingCoords.length})</h3>
                        <div className="cms-items-stack">
                          {pendingCoords.map((c) => (
                            <div key={c.id} className="cms-manage-row">
                              <div className="cms-manage-main">
                                <span className="cms-status-pill pendiente">Pendiente de revisión</span>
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
                                  ✓ Aceptar Coordinador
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
                      <h3>Coordinadores Aprobados y Otros ({approvedCoords.length + otherCoords.length})</h3>
                      <div className="cms-items-stack">
                        {[...approvedCoords, ...otherCoords].map((c) => (
                          <div key={c.id} className="cms-manage-row">
                            <div className="cms-manage-main">
                              <span className={`cms-status-pill ${c.status}`}>{statusLabel(c.status)}</span>
                              <strong>{c.name} — {c.orgName}</strong>
                              <small>{c.province} • {c.email} • Clave: <code>{c.accessCode}</code></small>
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

                {/* ADMIN TAB 2: ACTIVIDADES */}
                {adminTab === 'actividades' && (
                  <div className="cms-panel-card">
                    <h3>Moderación de Actividades Solidarias ({activities.length})</h3>
                    <div className="cms-items-stack">
                      {activities.map((act) => {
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
                                {act.orgName} • {act.date} • 👥 {count}/{act.slots} ciudadanos sumados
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
                                {act.status === 'aprobada' ? 'Pausar' : 'Aprobar'}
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

                {/* ADMIN TAB 4: CONTROL GLOBAL DE LA PÁGINA */}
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
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="story-window-footer">
          <div className="story-window-switchers">
            {cmsSession.role !== 'guest' && (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={logoutCms}
              >
                Cerrar sesión ({cmsSession.role === 'admin' ? 'Admin' : 'Coordinador'})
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
