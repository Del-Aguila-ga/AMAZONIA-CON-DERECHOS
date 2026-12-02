import React, { useState, useMemo } from 'react';
import { useCms, PROBLEM_TOPICS } from '../context/CmsContext';
import CardCarousel from './CardCarousel';
import imgBelen from '../assets/real-belen-palafitos.jpg';
import imgEscuela from '../assets/real/real-colegio-awajun.jpg';
import imgPosta from '../assets/real/real-nauta-loreto.jpg';
import imgLancha from '../assets/real/real-yurimaguas-lancha.jpg';
import imgMaranon from '../assets/real-maranon-loreto.jpg';
import imgTigre from '../assets/real-rio-tigre-loreto.jpg';
import {
  IconMapPin,
  IconUsers,
  IconCheckCircle2,
  IconSparkles,
  IconShield,
  IconX,
} from './Icons';

const ACTIVITY_PHOTOS = {
  belen: imgBelen,
  escuela: imgEscuela,
  posta: imgPosta,
  lancha: imgLancha,
  maranon: imgMaranon,
  tigre: imgTigre,
};

export default function SolidarityActivities() {
  const {
    activities,
    activitySignups,
    joinActivityAsCitizen,
    leaveActivitySignup,
    openCmsPortal,
    cmsSession,
  } = useCms();

  const [topicFilter, setTopicFilter] = useState('all');
  const [joiningActivity, setJoiningActivity] = useState(null);
  const [mySignupIds, setMySignupIds] = useState(() => {
    try {
      const saved = localStorage.getItem('amazonia_my_joined_activity_ids');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [joinForm, setJoinForm] = useState({
    fullName: '',
    contact: '',
    district: '',
    note: '',
  });
  const [joinError, setJoinError] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  const publicActivities = useMemo(() => {
    return activities
      .filter((a) => a.status === 'aprobada')
      .filter((a) => topicFilter === 'all' || a.topic === topicFilter)
      .sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [activities, topicFilter]);

  const getParticipantsCount = (activityId) =>
    activitySignups.filter((s) => s.activityId === activityId).length;

  const handleOpenJoin = (activity) => {
    setJoinError('');
    setJoinForm({ fullName: '', contact: '', district: '', note: '' });
    setJoiningActivity(activity);
  };

  const handleConfirmJoin = (e) => {
    e.preventDefault();
    if (!joiningActivity) return;
    const res = joinActivityAsCitizen(joiningActivity.id, joinForm);
    if (!res.ok) {
      setJoinError(res.error);
      return;
    }

    const nextMap = { ...mySignupIds, [joiningActivity.id]: res.signup.id };
    setMySignupIds(nextMap);
    try {
      localStorage.setItem('amazonia_my_joined_activity_ids', JSON.stringify(nextMap));
    } catch (err) {
      console.error(err);
    }

    setToastMsg(`¡Listo, ${res.signup.fullName}! Te sumaste a "${joiningActivity.title}".`);
    setJoiningActivity(null);
    setTimeout(() => setToastMsg(''), 5500);
  };

  const handleCancelMyJoin = (activityId) => {
    const signupId = mySignupIds[activityId];
    if (signupId) leaveActivitySignup(signupId);
    const nextMap = { ...mySignupIds };
    delete nextMap[activityId];
    setMySignupIds(nextMap);
    try {
      localStorage.setItem('amazonia_my_joined_activity_ids', JSON.stringify(nextMap));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section id="actividades" className="section-padding bg-light solidarity-activities-section">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-kicker kicker-green">
            ACCIÓN SOLIDARIA ABIERTA • SIN PERTENECER A UN VOLUNTARIADO
          </span>
          <h2 className="section-title">Actividades Solidarias de Organizaciones Juveniles</h2>
          <p className="section-subtitle">
            Los colectivos inscritos y aprobados publican aquí sus jornadas sobre salud, agua segura,
            protección infantil y defensa legal en Loreto. <strong>Cualquier ciudadano puede sumarse sin pertenecer a un voluntariado</strong>.
          </p>
        </div>

        {/* Role CMS Action Banner */}
        <div className="cms-role-gateway-bar">
          <div className="cms-role-gateway-info">
            <span className="stories-share-pill">
              <IconShield size={14} /> Espacio para Voceros y Coordinadores
            </span>
            <h3>
              {cmsSession.role === 'admin'
                ? 'Sesión Activa: Administradora de la Web'
                : cmsSession.role === 'coordinator'
                ? 'Sesión Activa: Vocero / Coordinador de Organización'
                : '¿Eres vocero o coordinador de un colectivo juvenil?'}
            </h3>
            <p>
              {cmsSession.role === 'admin'
                ? 'Revisa y aprueba las actividades enviadas por voceros, acepta coordinadores y gestiona toda la web.'
                : cmsSession.role === 'coordinator'
                ? 'Envía nuevas actividades solidarias de tu organización (pasan a aprobación de la Administradora) y revisa a los inscritos.'
                : 'Ingresa como vocero o coordinador de tu colectivo para enviar actividades solidarias; una vez aprobadas por la Administradora aparecerán aquí para toda la ciudadanía.'}
            </p>
          </div>

          <div className="cms-role-gateway-actions">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => openCmsPortal(cmsSession.role === 'admin' ? 'admin' : 'coordinator')}
            >
              <IconSparkles size={16} />
              {cmsSession.role === 'admin'
                ? 'Abrir Panel Administradora'
                : cmsSession.role === 'coordinator'
                ? 'Ir a mi Panel de Vocero'
                : 'Portal de Voceros / Coordinadores'}
            </button>
          </div>
        </div>

        {toastMsg && (
          <div className="stories-publish-toast" role="status">
            <IconCheckCircle2 size={18} />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Quick Topic Filter Pills */}
        <div className="activity-topic-filters" role="tablist" aria-label="Filtrar actividades por problemática">
          <button
            type="button"
            className={`activity-filter-pill ${topicFilter === 'all' ? 'active' : ''}`}
            onClick={() => setTopicFilter('all')}
          >
            Todas ({activities.filter((a) => a.status === 'aprobada').length})
          </button>
          {PROBLEM_TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              className={`activity-filter-pill ${topicFilter === topic ? 'active' : ''}`}
              onClick={() => setTopicFilter(topic)}
            >
              {topic}
            </button>
          ))}
        </div>

        {publicActivities.length === 0 ? (
          <div className="no-orgs-found">
            <IconUsers size={38} />
            <h3>No hay actividades activas en esta línea</h3>
            <p>Prueba otra problemática o abre el Panel de Coordinador para publicar una nueva jornada.</p>
          </div>
        ) : (
          <CardCarousel
            key={topicFilter + publicActivities.length}
            itemCount={publicActivities.length}
            ariaLabel="Actividades solidarias abiertas a ciudadanos"
          >
            {publicActivities.map((act) => {
              const joinedCount = getParticipantsCount(act.id);
              const pct = Math.min(100, Math.round((joinedCount / Math.max(1, act.slots)) * 100));
              const alreadyJoined = Boolean(
                mySignupIds[act.id] && activitySignups.some((s) => s.id === mySignupIds[act.id])
              );

              return (
                <article key={act.id} className="solidarity-activity-card">
                  <div className="activity-card-media">
                    <img
                      src={ACTIVITY_PHOTOS[act.imageKey] || imgBelen}
                      alt={act.title}
                      loading="lazy"
                    />
                    <span className="activity-date-pill">
                      📅 {act.date} · {act.time}
                    </span>
                    {act.featured && (
                      <span className="activity-featured-pill">★ Prioritaria</span>
                    )}
                  </div>

                  <div className="activity-card-body">
                    <div className="activity-badges-row">
                      <span className="story-tab-badge">{act.topic}</span>
                      <span className="citizen-open-pill">Abierto a ciudadanos</span>
                    </div>

                    <h3 className="activity-card-title">{act.title}</h3>

                    <p className="activity-org-line">
                      Organiza: <strong>{act.orgName}</strong> ({act.coordinatorName})
                    </p>

                    <p className="activity-card-desc">{act.description}</p>

                    <div className="activity-meta-grid">
                      <span><IconMapPin size={14} /> {act.location}</span>
                      <span><IconUsers size={14} /> {act.modality}</span>
                    </div>

                    <div className="activity-slots-bar-wrap">
                      <div className="activity-slots-labels">
                        <span>{joinedCount} ciudadanos sumados</span>
                        <span>Cupo: {act.slots}</span>
                      </div>
                      <div className="activity-slots-track">
                        <div className="activity-slots-fill" style={{ width: `${pct}%` }} />
                      </div>
                    </div>

                    <div className="activity-card-footer">
                      {alreadyJoined ? (
                        <div className="activity-joined-state">
                          <span className="joined-badge">
                            <IconCheckCircle2 size={15} /> Ya estás sumado/a
                          </span>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline"
                            onClick={() => handleCancelMyJoin(act.id)}
                          >
                            Salir
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-primary btn-sm activity-join-btn"
                          onClick={() => handleOpenJoin(act)}
                        >
                          Súmate sin ser voluntario →
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </CardCarousel>
        )}
      </div>

      {/* FLOATING CITIZEN JOIN MODAL */}
      {joiningActivity && (
        <div
          className="story-fullscreen-backdrop"
          onClick={() => setJoiningActivity(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="join-activity-title"
        >
          <div
            className="story-fullscreen-window story-composer-window"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="story-window-topbar">
              <div className="story-window-meta">
                <span className="hud-coord-pill">PARTICIPACIÓN CIUDADANA LIBRE</span>
                <span className="citizen-story-badge">No requiere pertenecer a un colectivo</span>
              </div>
              <button
                type="button"
                className="story-window-close-btn"
                onClick={() => setJoiningActivity(null)}
                aria-label="Cerrar ventana"
              >
                <IconX size={18} />
                <span>Cerrar</span>
              </button>
            </div>

            <form className="story-composer-form" onSubmit={handleConfirmJoin}>
              <div className="story-window-scroll-body">
                <div className="story-window-content">
                  <h2 id="join-activity-title" className="featured-title">
                    Sumarme a: {joiningActivity.title}
                  </h2>
                  <p className="story-composer-intro">
                    Organiza <strong>{joiningActivity.orgName}</strong> • {joiningActivity.date} ({joiningActivity.time}) en{' '}
                    <strong>{joiningActivity.location}</strong>. Déjanos tus datos para que el coordinador te envíe el punto exacto y coordinación.
                  </p>

                  {joinError && (
                    <div className="story-form-error" role="alert">
                      {joinError}
                    </div>
                  )}

                  <div className="form-grid-two">
                    <div className="form-group">
                      <label htmlFor="join-name">Tu nombre completo *</label>
                      <input
                        id="join-name"
                        type="text"
                        className="form-control"
                        placeholder="Ej. Andrea Vela Ríos"
                        value={joinForm.fullName}
                        onChange={(e) =>
                          setJoinForm((prev) => ({ ...prev, fullName: e.target.value }))
                        }
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="join-contact">WhatsApp o Correo de contacto *</label>
                      <input
                        id="join-contact"
                        type="text"
                        className="form-control"
                        placeholder="Ej. +51 965 111 222 o correo"
                        value={joinForm.contact}
                        onChange={(e) =>
                          setJoinForm((prev) => ({ ...prev, contact: e.target.value }))
                        }
                        required
                      />
                    </div>

                    <div className="form-group full-width">
                      <label htmlFor="join-district">Distrito / Comunidad (Loreto)</label>
                      <input
                        id="join-district"
                        type="text"
                        className="form-control"
                        placeholder="Ej. Iquitos / Belén / Nauta / San Juan"
                        value={joinForm.district}
                        onChange={(e) =>
                          setJoinForm((prev) => ({ ...prev, district: e.target.value }))
                        }
                      />
                    </div>

                    <div className="form-group full-width">
                      <label htmlFor="join-note">¿Cómo te gustaría apoyar? (opcional)</label>
                      <textarea
                        id="join-note"
                        rows={3}
                        className="form-control"
                        placeholder="Ej. Soy estudiante / vecino y puedo apoyar con logística, difusión o traducción..."
                        value={joinForm.note}
                        onChange={(e) =>
                          setJoinForm((prev) => ({ ...prev, note: e.target.value }))
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="story-window-footer">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setJoiningActivity(null)}
                >
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary btn-sm">
                  Confirmar mi Participación Ciudadana
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
