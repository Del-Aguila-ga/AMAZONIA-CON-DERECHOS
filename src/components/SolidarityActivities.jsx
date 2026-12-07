import React, { useState, useMemo } from 'react';
import { useCms, PROBLEM_TOPICS } from '../context/CmsContext';
import { usePersistentDraft } from '../hooks/usePersistentDraft';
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

const LORETO_PLACES = [
  { id: 'all', label: 'Todos los lugares de Loreto', keywords: [] },
  { id: 'maynas', label: 'Maynas (Iquitos)', keywords: ['maynas', 'iquitos'] },
  { id: 'belen', label: 'Belén (Maynas)', keywords: ['belén', 'belen'] },
  { id: 'punchana', label: 'Punchana (Maynas)', keywords: ['punchana'] },
  { id: 'sanjuan', label: 'San Juan Bautista (Maynas)', keywords: ['san juan'] },
  { id: 'nauta', label: 'Loreto (Nauta)', keywords: ['nauta', 'loreto (nauta)', 'marañón', 'maranon'] },
  { id: 'yurimaguas', label: 'Alto Amazonas (Yurimaguas)', keywords: ['alto amazonas', 'yurimaguas'] },
  { id: 'datem', label: 'Datem del Marañón (San Lorenzo)', keywords: ['datem', 'san lorenzo'] },
  { id: 'requena', label: 'Requena', keywords: ['requena'] },
  { id: 'ucayali', label: 'Ucayali (Contamana)', keywords: ['contamana', 'ucayali'] },
  { id: 'castilla', label: 'Mariscal Ramón Castilla', keywords: ['castilla', 'caballococha'] },
  { id: 'putumayo', label: 'Putumayo', keywords: ['putumayo', 'estrecho'] },
];

const OFFICIAL_LORETO_PROGRAMS = [
  {
    id: 'off-drel-siseve',
    institution: 'GREL / DREL — Gobierno Regional de Loreto',
    title: 'Talleres de Prevención de Violencia Escolar y Soporte Socioemocional (SíseVe)',
    topic: 'Violencia Escolar y Protección Infantil',
    placeIds: ['all', 'maynas', 'belen', 'punchana', 'sanjuan', 'nauta', 'yurimaguas', 'datem', 'requena', 'ucayali', 'castilla', 'putumayo'],
    locationLabel: 'Toda la Región Loreto (GREL / UGELs y Maynas)',
    description:
      'Jornadas oficiales de la Dirección Regional de Educación de Loreto y el Gobierno Regional junto a las UGEL y DIRESA Loreto sobre protocolos frente al acoso escolar, portal SíseVe y salud mental estudiantil.',
    officialUrl: 'https://www.gob.pe/institucion/regionloreto/noticias',
    officialLabel: 'Ver noticias y talleres GORE/DREL Loreto ↗',
  },
  {
    id: 'off-maynas-salud',
    institution: 'Municipalidad Provincial de Maynas',
    title: 'Campañas Gratuitas de Salud Integral y Acción Cívica Multisectorial',
    topic: 'Salud Integral y Salud Mental',
    placeIds: ['maynas', 'belen', 'punchana', 'sanjuan'],
    locationLabel: 'Maynas (Iquitos — AA.HH. y pueblos jóvenes)',
    description:
      'Campañas municipales gratuitas con atención en medicina general, pediatría, obstetricia, odontología, vacunación, descarte de anemia y orientación social en coordinación con postas médicas (IPRESS) y SIS.',
    officialUrl: 'https://www.gob.pe/institucion/munimaynas/noticias',
    officialLabel: 'Ver talleres y campañas Muni. Maynas ↗',
  },
  {
    id: 'off-maynas-demuna',
    institution: 'Municipalidad Provincial de Maynas — DEMUNA',
    title: 'Talleres Preventivos Juveniles DEMUNA y Habla Franco (DEVIDA)',
    topic: 'Derechos Humanos y Prevención de la Violencia',
    placeIds: ['maynas', 'belen', 'punchana', 'sanjuan'],
    locationLabel: 'Maynas (Iquitos)',
    description:
      'Talleres formativos dirigidos a adolescentes y jóvenes sobre habilidades para la vida, prevención de conductas de riesgo, estilos de vida saludables y defensa de derechos fundamentales.',
    officialUrl: 'https://www.gob.pe/institucion/munimaynas/noticias',
    officialLabel: 'Ver noticias y talleres DEMUNA Maynas ↗',
  },
  {
    id: 'off-belen-juventud',
    institution: 'Municipalidad Distrital de Belén',
    title: 'Centro de Desarrollo Juvenil, Salud Sexual y Campañas contra la Anemia',
    topic: 'Educación Sexual Integral (ESI)',
    placeIds: ['belen', 'maynas'],
    locationLabel: 'Belén (Maynas, Loreto)',
    description:
      'Talleres gratuitos de liderazgo, autoestima y salud sexual responsable, junto a jornadas itinerantes con GERESA Loreto (nutrición, anemia, psicología) y trámites gratuitos de DNI con RENIEC.',
    officialUrl: 'https://www.gob.pe/institucion/munibelen-loreto/noticias',
    officialLabel: 'Ver noticias y talleres Muni. Belén ↗',
  },
  {
    id: 'off-punchana-social',
    institution: 'Municipalidad Distrital de Punchana',
    title: 'Programas Sociales, Salud Comunitaria y Atención DEMUNA Punchana',
    topic: 'Salud Integral y Salud Mental',
    placeIds: ['punchana', 'maynas'],
    locationLabel: 'Punchana (Maynas, Loreto)',
    description:
      'Campañas municipales de desarrollo social, jornadas preventivas de salud comunitaria y atención gratuita de DEMUNA para la protección de niñas, niños y adolescentes del distrito.',
    officialUrl: 'https://www.gob.pe/institucion/munipunchana/noticias',
    officialLabel: 'Ver noticias y talleres Muni. Punchana ↗',
  },
  {
    id: 'off-sanjuan-salud',
    institution: 'Municipalidad Distrital de San Juan Bautista',
    title: 'Campañas Descentralizadas de Salud Integral, Nutrición y Juventud',
    topic: 'Pobreza Multidimensional y Seguridad Alimentaria',
    placeIds: ['sanjuan', 'maynas'],
    locationLabel: 'San Juan Bautista (Maynas, Loreto)',
    description:
      'Atenciones médicas gratuitas en asentamientos humanos, sesiones demostrativas de alimentos ricos en hierro contra la anemia infantil, sensibilización escolar y programas comunitarios de juventud.',
    officialUrl: 'https://www.gob.pe/institucion/munisanjuanbautista-loreto/noticias',
    officialLabel: 'Ver noticias y talleres San Juan Bautista ↗',
  },
  {
    id: 'off-nauta-familias',
    institution: 'Municipalidad Provincial de Loreto - Nauta',
    title: 'Programa "Familias Saludables" y Orientación Psicológica/Legal DEMUNA Nauta',
    topic: 'Salud Integral y Salud Mental',
    placeIds: ['nauta'],
    locationLabel: 'Calle Manuel Pacaya #381, Nauta (Provincia de Loreto)',
    description:
      'Servicios gratuitos de DEMUNA (apoyo psicológico, asesoría legal y protección infantil) y jornadas del programa Familias Saludables en articulación con el Centro de Salud Mental Comunitario Nauta.',
    officialUrl: 'https://www.muninauta.gob.pe',
    officialLabel: 'Ver web oficial Muni. Loreto-Nauta ↗',
  },
  {
    id: 'off-yurimaguas-demuna',
    institution: 'Municipalidad Provincial de Alto Amazonas',
    title: 'Campañas Médicas Gratuitas y Talleres Preventivos DEMUNA Alto Amazonas',
    topic: 'Asesoría Legal y Línea 100',
    placeIds: ['yurimaguas'],
    locationLabel: 'Plaza de Armas N° 112-114, Yurimaguas (Alto Amazonas)',
    description:
      'Jornadas médicas gratuitas para niñez, juventudes y población vulnerable junto a charlas de sensibilización, orientación psicológica y defensa de derechos desde la DEMUNA y Gerencia de Programas Sociales.',
    officialUrl: 'https://www.munimpaa.org.pe',
    officialLabel: 'Ver web oficial Alto Amazonas ↗',
  },
];

export default function SolidarityActivities() {
  const {
    activities,
    activitySignups,
    attendanceFormConfig,
    joinActivityAsCitizen,
    leaveActivitySignup,
  } = useCms();

  const [topicFilter, setTopicFilter] = useState('all');
  const [placeFilter, setPlaceFilter] = useState('all');
  const [joiningActivity, setJoiningActivity] = useState(null);
  const [mySignupIds, setMySignupIds] = useState(() => {
    try {
      const saved = localStorage.getItem('amazonia_my_joined_activity_ids');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const INITIAL_JOIN_FORM = {
    fullName: '',
    contact: '',
    district: '',
    availability: 'Horario completo',
    note: '',
  };
  const [joinForm, setJoinForm, clearJoinDraft] = usePersistentDraft(
    'amazonia_draft_activity_join',
    INITIAL_JOIN_FORM
  );
  const [joinError, setJoinError] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  const selectedPlaceObj = useMemo(
    () => LORETO_PLACES.find((p) => p.id === placeFilter) || LORETO_PLACES[0],
    [placeFilter]
  );

  const publicActivities = useMemo(() => {
    return activities
      .filter((a) => a.status === 'aprobada')
      .filter((a) => topicFilter === 'all' || a.topic === topicFilter)
      .filter((a) => {
        if (placeFilter === 'all') return true;
        const loc = (a.location || '').toLowerCase();
        return selectedPlaceObj.keywords.some((kw) => loc.includes(kw));
      })
      .sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [activities, topicFilter, placeFilter, selectedPlaceObj]);

  const filteredOfficialPrograms = useMemo(() => {
    return OFFICIAL_LORETO_PROGRAMS.filter((prog) => {
      if (placeFilter === 'all') return true;
      return prog.placeIds.includes(placeFilter);
    });
  }, [placeFilter]);

  const getParticipantsCount = (activityId) =>
    activitySignups.filter((s) => s.activityId === activityId).length;

  const handleOpenJoin = (activity) => {
    setJoinError('');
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
    clearJoinDraft();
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

        {/* Menú de Lugares de Loreto para encontrar actividades cercanas */}
        <div className="activity-location-menu-bar">
          <div className="activity-location-menu-head">
            <div className="activity-location-label">
              <IconMapPin size={18} />
              <div>
                <strong>Buscar actividades cercanas por lugar en Loreto</strong>
                <span>Filtra jornadas de organizaciones juveniles, municipalidades y DREL según tu provincia o distrito.</span>
              </div>
            </div>
            <select
              aria-label="Seleccionar lugar de Loreto para encontrar actividades cercanas"
              className="form-control activity-location-select"
              value={placeFilter}
              onChange={(e) => setPlaceFilter(e.target.value)}
            >
              {LORETO_PLACES.map((place) => (
                <option key={place.id} value={place.id}>
                  📍 {place.label}
                </option>
              ))}
            </select>
          </div>

          <div className="activity-location-pills" role="group" aria-label="Accesos rápidos por lugar">
            {LORETO_PLACES.slice(0, 8).map((place) => (
              <button
                key={place.id}
                type="button"
                className={`activity-filter-pill ${placeFilter === place.id ? 'active' : ''}`}
                onClick={() => setPlaceFilter(place.id)}
              >
                {place.id === 'all' ? '🌎 Todos' : `📍 ${place.label}`}
              </button>
            ))}
          </div>
        </div>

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
                <h3>Aún no hay actividades de organizaciones juveniles publicadas</h3>
                <p>
                  Aquí solo se publican actividades <strong>100% reales</strong> propuestas por organizaciones juveniles verificadas y aprobadas por la Administradora. Mientras tanto, revisa abajo las campañas oficiales vigentes de la <strong>DREL y Municipalidades de Loreto</strong>.
                </p>
                <a href="#voluntariado" className="btn btn-primary btn-sm" style={{ marginTop: '12px' }}>
                  Inscribir mi organización juvenil para publicar actividades
                </a>
              </>
            ) : (
              <>
                <h3>No hay actividades juveniles en {selectedPlaceObj.label} con este filtro</h3>
                <p>Prueba elegir otro lugar de Loreto o selecciona "Todos los lugares de Loreto".</p>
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
                      src={act.customImageUrl || ACTIVITY_PHOTOS[act.imageKey] || imgBelen}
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

        {/* PROGRAMAS Y CAMPAÑAS OFICIALES VERIFICADAS (DREL Y MUNICIPALIDADES DE LORETO) */}
        <div className="official-loreto-block">
          <div className="official-loreto-head">
            <div>
              <span className="section-kicker kicker-green">
                FUENTES OFICIALES GOB.PE • MUNICIPALIDADES DE LORETO Y DREL
              </span>
              <h3 className="official-loreto-title">
                Programas y Campañas Reales de Municipalidades de Loreto y DREL
                {placeFilter !== 'all' ? ` — ${selectedPlaceObj.label}` : ''}
              </h3>
              <p className="official-loreto-subtitle">
                Enlaces directos a la sección oficial de <strong>Noticias y Talleres</strong> en Gob.pe de cada municipalidad y del Gobierno Regional de Loreto, donde publican sus convocatorias, campañas médicas y talleres más recientes.
              </p>
            </div>
          </div>

          <div className="official-loreto-grid">
            {filteredOfficialPrograms.map((prog) => (
              <article key={prog.id} className="official-loreto-card">
                <div className="official-loreto-card-top">
                  <span className="official-inst-badge">🏛️ {prog.institution}</span>
                  <span className="official-loc-badge">
                    <IconMapPin size={13} /> {prog.locationLabel}
                  </span>
                </div>
                <h4>{prog.title}</h4>
                <p>{prog.description}</p>
                <div className="official-loreto-card-foot">
                  <span className="story-tab-badge">{prog.topic}</span>
                  <a
                    href={prog.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    {prog.officialLabel}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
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
