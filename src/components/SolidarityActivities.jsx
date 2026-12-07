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
    attendanceFormConfig,
    joinActivityAsCitizen,
    leaveActivitySignup,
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
    availability: 'Horario completo',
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
    setJoinForm({
      fullName: '',
      contact: '',
      district: '',
      availability: 'Horario completo',
      note: '',
    });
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

    setToastMsg(
      `¡Gracias, ${res.signup.fullName}! Tu solicitud y mensaje fueron enviados al coordinador de "${joiningActivity.title}".`
    );
    setJoiningActivity(null);
    setTimeout(() => setToastMsg(''), 6000);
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
            Jornadas aprobadas de las organizaciones juveniles de Loreto.{' '}
            <strong>Si no perteneces a un voluntariado, completa el formulario de asistencia</strong> para enviar tu mensaje al coordinador y participar.
          </p>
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
            {activities.filter((a) => a.status === 'aprobada').length === 0 ? (
              <>
                <h3>Aún no hay actividades solidarias publicadas</h3>
                <p>
                  En esta sección solo se publican actividades <strong>100% reales</strong> propuestas por organizaciones juveniles verificadas y aprobadas por la Administradora.
                </p>
                <a href="#voluntariado" className="btn btn-primary btn-sm" style={{ marginTop: '12px' }}>
                  Inscribir mi organización juvenil para publicar actividades
                </a>
              </>
            ) : (
              <>
                <h3>No hay actividades activas en esta línea</h3>
                <p>Prueba seleccionar otra problemática en los filtros superiores.</p>
              </>
            )}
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
                      {!attendanceFormConfig.enabled ? (
                        <span className="cms-empty-note">Formulario de asistencia cerrado temporalmente</span>
                      ) : alreadyJoined ? (
                        <div className="activity-joined-state">
                          <span className="joined-badge">
                            <IconCheckCircle2 size={15} /> Mensaje enviado al coordinador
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
                          Asistir a esta actividad →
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

      {/* FLOATING CITIZEN ATTENDANCE FORM MODAL (Controlled by Admin Intranet) */}
      {joiningActivity && attendanceFormConfig.enabled && (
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
                <span className="hud-coord-pill">{attendanceFormConfig.formTitle}</span>
                <span className="citizen-story-badge">Llega directo al coordinador</span>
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
                    {joiningActivity.title}
                  </h2>
                  <p className="story-composer-intro">
                    <strong>{joiningActivity.orgName}</strong> (Coordinador: {joiningActivity.coordinatorName}) • {joiningActivity.date} · {joiningActivity.time} en{' '}
                    <strong>{joiningActivity.location}</strong>.
                    <br />
                    {attendanceFormConfig.formIntro}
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

                    <div className={`form-group ${attendanceFormConfig.showAvailability ? '' : 'full-width'}`}>
                      <label htmlFor="join-district">
                        Distrito / Comunidad (Loreto) {attendanceFormConfig.requireDistrict ? '*' : '(opcional)'}
                      </label>
                      <input
                        id="join-district"
                        type="text"
                        className="form-control"
                        placeholder="Ej. Iquitos / Belén / Nauta / San Juan"
                        value={joinForm.district}
                        onChange={(e) =>
                          setJoinForm((prev) => ({ ...prev, district: e.target.value }))
                        }
                        required={Boolean(attendanceFormConfig.requireDistrict)}
                      />
                    </div>

                    {attendanceFormConfig.showAvailability && (
                      <div className="form-group">
                        <label htmlFor="join-availability">Disponibilidad / Turno</label>
                        <select
                          id="join-availability"
                          className="form-control"
                          value={joinForm.availability}
                          onChange={(e) =>
                            setJoinForm((prev) => ({ ...prev, availability: e.target.value }))
                          }
                        >
                          <option value="Horario completo">Horario completo</option>
                          <option value="Turno mañana">Turno mañana</option>
                          <option value="Turno tarde">Turno tarde</option>
                          <option value="Apoyo previo / difusión">Apoyo previo o difusión</option>
                        </select>
                      </div>
                    )}

                    <div className="form-group full-width">
                      <label htmlFor="join-note">{attendanceFormConfig.messageLabel}</label>
                      <textarea
                        id="join-note"
                        rows={3}
                        className="form-control"
                        placeholder="Escribe un mensaje breve para el coordinador (por ejemplo, si puedes apoyar en logística, traducción, materiales o asistencia)..."
                        value={joinForm.note}
                        onChange={(e) =>
                          setJoinForm((prev) => ({ ...prev, note: e.target.value }))
                        }
                        required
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
                  {attendanceFormConfig.submitLabel}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
