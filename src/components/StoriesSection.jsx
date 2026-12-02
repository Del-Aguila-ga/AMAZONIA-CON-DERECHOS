import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { STORIES_DATA } from '../data/platformData';
import CardCarousel from './CardCarousel';
import imgEscuela from '../assets/real/real-colegio-awajun.jpg';
import imgPosta from '../assets/real/real-nauta-loreto.jpg';
import imgJuventud from '../assets/real-awajun-wampis.jpg';
import imgBelen from '../assets/real-belen-palafitos.jpg';
import imgMaranon from '../assets/real-maranon-loreto.jpg';
import imgTigre from '../assets/real-rio-tigre-loreto.jpg';
import imgLancha from '../assets/real/real-yurimaguas-lancha.jpg';
import {
  IconMapPin,
  IconUsers,
  IconHeartPulse,
  IconX,
  IconCheckCircle2,
  IconShield,
  IconSparkles,
} from './Icons';

const STORAGE_KEY = 'amazonia_loretana_citizen_stories';

const STORY_IMAGES = {
  'madres-cenepa': imgEscuela,
  'travesia-maranon': imgPosta,
  'liderazgo-joven': imgJuventud,
  belen: imgBelen,
  maranon: imgMaranon,
  tigre: imgTigre,
  lancha: imgLancha,
  escuela: imgEscuela,
  posta: imgPosta,
  juventud: imgJuventud,
};

const PHOTO_CHOICES = [
  { key: 'belen', label: 'Belén / Palafitos', src: imgBelen },
  { key: 'maranon', label: 'Río Marañón', src: imgMaranon },
  { key: 'tigre', label: 'Cuenca del Tigre', src: imgTigre },
  { key: 'lancha', label: 'Transporte Fluvial', src: imgLancha },
  { key: 'escuela', label: 'Escuela Amazónica', src: imgEscuela },
  { key: 'posta', label: 'Comunidad Nauta', src: imgPosta },
];

const WITNESS_ROLES = [
  'Testigo presencial',
  'Ciudadano/a afectado/a',
  'Promotor/a comunitario',
  'Familiar o vecino/a',
];

const PROVINCE_OPTIONS = [
  'Maynas (Iquitos / Belén)',
  'Loreto (Nauta / Marañón)',
  'Alto Amazonas (Yurimaguas)',
  'Datem del Marañón (San Lorenzo)',
  'Requena / Ucayali',
  'Mariscal Ramón Castilla (Caballococha)',
  'Putumayo (San Antonio del Estrecho)',
  'Condorcanqui (El Cenepa / Nieva)',
];

const THEME_OPTIONS = [
  'Acceso a Salud y VIH / TARV',
  'Violencia Escolar o de Género',
  'Agua Segura y Saneamiento',
  'Educación Intercultural y Deserción',
  'Abandono Estatal y Transporte Fluvial',
  'Defensa Territorial y Derechos Humanos',
];

const INITIAL_FORM = {
  role: 'Testigo presencial',
  isAnonymous: false,
  author: '',
  province: 'Maynas (Iquitos / Belén)',
  communityDetail: '',
  theme: 'Acceso a Salud y VIH / TARV',
  title: '',
  quote: '',
  narrative: '',
  impact: '',
  imageKey: 'belen',
};

export default function StoriesSection() {
  const [citizenStories, setCitizenStories] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch (e) {
      console.error(e);
    }
    return [];
  });

  const [openStoryId, setOpenStoryId] = useState(null);
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [formError, setFormError] = useState('');
  const [publishNotice, setPublishNotice] = useState('');

  const [lightsCount, setLightsCount] = useState({
    'madres-cenepa': 148,
    'travesia-maranon': 112,
    'liderazgo-joven': 194,
  });
  const [litMap, setLitMap] = useState({});

  const allStories = useMemo(
    () => [...citizenStories, ...STORIES_DATA],
    [citizenStories]
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(citizenStories));
    } catch (e) {
      console.error(e);
    }
  }, [citizenStories]);

  const activeStory = allStories.find((s) => s.id === openStoryId) || null;
  const activeIdx = allStories.findIndex((s) => s.id === openStoryId);

  const handleLightCandle = (id) => {
    if (litMap[id]) return;
    setLightsCount((prev) => ({ ...prev, [id]: (prev[id] ?? 1) + 1 }));
    setLitMap((prev) => ({ ...prev, [id]: true }));
  };

  const stepStory = useCallback(
    (dir) => {
      if (activeIdx === -1 || allStories.length === 0) return;
      const next = (activeIdx + dir + allStories.length) % allStories.length;
      setOpenStoryId(allStories[next].id);
    },
    [activeIdx, allStories]
  );

  // Escape key & lock background scroll when either floating window is open
  useEffect(() => {
    if (!openStoryId && !isComposerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenStoryId(null);
        setIsComposerOpen(false);
      } else if (openStoryId && !isComposerOpen) {
        if (e.key === 'ArrowRight') stepStory(1);
        if (e.key === 'ArrowLeft') stepStory(-1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [openStoryId, isComposerOpen, stepStory]);

  const handleFieldChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormError('');
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handlePublishStory = (e) => {
    e.preventDefault();
    const cleanTitle = formData.title.trim();
    const cleanNarrative = formData.narrative.trim();

    if (cleanTitle.length < 5) {
      setFormError('Escribe un título breve (mínimo 5 caracteres) para identificar el relato.');
      return;
    }
    if (cleanNarrative.length < 20) {
      setFormError('Describe lo ocurrido o presenciado con un poco más de detalle (mínimo 20 caracteres).');
      return;
    }

    const cleanCommunity = formData.communityDetail.trim()
      ? `${formData.communityDetail.trim()}, ${formData.province}`
      : formData.province;

    const autoQuote =
      formData.quote.trim() ||
      (cleanNarrative.length > 150
        ? `${cleanNarrative.slice(0, 147)}...`
        : cleanNarrative);

    const authorLabel = formData.isAnonymous
      ? 'Testimonio anónimo (Identidad protegida)'
      : formData.author.trim() || 'Ciudadano/a de Loreto';

    const todayLabel = new Date().toLocaleDateString('es-PE', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    const newStory = {
      id: `ciudadano-${Date.now()}`,
      title: cleanTitle,
      community: cleanCommunity,
      people: `${formData.role} • ${todayLabel}`,
      author: authorLabel,
      quote: autoQuote,
      narrative: cleanNarrative,
      theme: formData.theme,
      impact:
        formData.impact.trim() ||
        'Testimonio ciudadano sumado a la memoria colectiva para exigir atención en Loreto',
      imageKey: formData.imageKey,
      isCitizenSubmission: true,
    };

    setCitizenStories((prev) => [newStory, ...prev]);
    setLightsCount((prev) => ({ ...prev, [newStory.id]: 1 }));
    setFormData(INITIAL_FORM);
    setFormError('');
    setIsComposerOpen(false);
    setOpenStoryId(newStory.id);
    setPublishNotice(`Relato "${cleanTitle}" publicado y visible en el carrusel.`);
    setTimeout(() => setPublishNotice(''), 6000);
  };

  const handleDeleteCitizenStory = (id) => {
    setCitizenStories((prev) => prev.filter((item) => item.id !== id));
    setOpenStoryId(null);
  };

  const getStoryImage = (story) =>
    STORY_IMAGES[story.imageKey] || STORY_IMAGES[story.id] || imgEscuela;

  return (
    <section id="historias" className="section-padding bg-light">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-kicker">08 · MEMORIA, RESISTENCIA Y DIGNIDAD</span>
          <h2 className="section-title">Historias que Necesitan ser Escuchadas</h2>
          <p className="section-subtitle">
            Pulsa sobre cualquier relato flotante para abrir su historia en ventana completa.
            Si fuiste testigo o viviste esta problemática en Loreto, también puedes compartir tu testimonio.
          </p>
        </div>

        {/* Citizen / Witness Submission Trigger Bar */}
        <div className="stories-share-cta-bar">
          <div className="stories-share-cta-copy">
            <span className="stories-share-pill">
              <IconSparkles size={14} /> Voz Ciudadana y Testigos · {allStories.length} relatos
            </span>
            <h3>¿Presenciaste o viviste esta problemática en tu comunidad?</h3>
            <p>
              Comparte lo ocurrido (con tu nombre o de forma 100% anónima) para visibilizar la realidad de tu cuenca o barrio.
            </p>
          </div>

          <button
            type="button"
            className="btn btn-primary stories-share-cta-btn"
            onClick={() => {
              setFormError('');
              setIsComposerOpen(true);
            }}
          >
            + Contar o Denunciar mi Historia
          </button>
        </div>

        {publishNotice && (
          <div className="stories-publish-toast" role="status">
            <IconCheckCircle2 size={18} />
            <span>{publishNotice}</span>
          </div>
        )}

        {/* Floating Story Trigger Cards inside Carousel */}
        <CardCarousel itemCount={allStories.length} ariaLabel="Relatos y testimonios de Loreto">
          {allStories.map((story, idx) => (
            <article
              key={story.id}
              className={`floating-story-card ${story.isCitizenSubmission ? 'is-citizen-story' : ''}`}
              onClick={() => setOpenStoryId(story.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setOpenStoryId(story.id)}
            >
              <div className="floating-story-media">
                <img
                  src={getStoryImage(story)}
                  alt={story.title}
                  loading="lazy"
                />
                <span className="floating-story-num">
                  {story.isCitizenSubmission ? 'VOZ CIUDADANA' : String(idx + 1).padStart(2, '0')}
                </span>
                <span className="floating-story-open-pill">⤢ Abrir ventana</span>
              </div>

              <div className="floating-story-body">
                <div className="story-header-meta">
                  <span className="story-tab-badge">{story.theme}</span>
                  <span className="people-badge">{story.people}</span>
                </div>

                <h3 className="story-tab-title">{story.title}</h3>
                <p className="floating-story-excerpt">"{story.quote.slice(0, 120)}..."</p>

                <div className="floating-story-foot">
                  <span><IconMapPin size={14} /> {story.community}</span>
                  <span className="floating-story-cta">Leer relato →</span>
                </div>
              </div>
            </article>
          ))}
        </CardCarousel>
      </div>

      {/* FULLSCREEN FLOATING STORY READER WINDOW */}
      {activeStory && (
        <div
          className="story-fullscreen-backdrop"
          onClick={() => setOpenStoryId(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="floating-story-title"
        >
          <div
            className="story-fullscreen-window"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Sticky Window Controls */}
            <div className="story-window-topbar">
              <div className="story-window-meta">
                <span className="hud-coord-pill">
                  RELATO {String(activeIdx + 1).padStart(2, '0')} / {String(allStories.length).padStart(2, '0')}
                </span>
                {activeStory.isCitizenSubmission && (
                  <span className="citizen-story-badge">✓ Aporte Ciudadano</span>
                )}
                <span className="featured-badge">{activeStory.theme}</span>
                <span className="featured-people">{activeStory.people}</span>
              </div>

              <button
                type="button"
                className="story-window-close-btn"
                onClick={() => setOpenStoryId(null)}
                aria-label="Cerrar ventana de historia"
              >
                <IconX size={18} />
                <span>Cerrar</span>
              </button>
            </div>

            {/* Scrollable Fullscreen Content */}
            <div className="story-window-scroll-body">
              <div className="story-window-hero-img">
                <img
                  src={getStoryImage(activeStory)}
                  alt={activeStory.title}
                />
                <span className="hud-coord-pill">📍 {activeStory.community}</span>
              </div>

              <div className="story-window-content">
                <h2 id="floating-story-title" className="featured-title">
                  {activeStory.title}
                </h2>
                <div className="featured-author-row">
                  <IconUsers size={16} />
                  <span>{activeStory.author} • {activeStory.community}</span>
                </div>

                <blockquote className="featured-quote">
                  <p>"{activeStory.quote}"</p>
                </blockquote>

                <div className="featured-body-text">
                  <p>{activeStory.narrative}</p>
                </div>

                <div className="story-impact-box">
                  <div className="impact-icon">
                    <IconHeartPulse size={22} />
                  </div>
                  <div className="impact-info">
                    <span className="impact-label">Impacto y Reclamo Colectivo:</span>
                    <strong className="impact-value">{activeStory.impact}</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Sticky Action & Switch Bar */}
            <div className="story-window-footer">
              <div className="story-window-switchers">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => stepStory(-1)}
                >
                  ← Anterior
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => stepStory(1)}
                >
                  Siguiente →
                </button>
              </div>

              <div className="story-window-actions">
                {activeStory.isCitizenSubmission && (
                  <button
                    type="button"
                    className="btn btn-sm story-delete-citizen-btn"
                    onClick={() => handleDeleteCitizenStory(activeStory.id)}
                  >
                    Eliminar relato
                  </button>
                )}
                <button
                  type="button"
                  className={`btn btn-sm ${litMap[activeStory.id] ? 'btn-accent' : 'btn-outline'}`}
                  onClick={() => handleLightCandle(activeStory.id)}
                >
                  🕯️ {litMap[activeStory.id] ? 'Luz encendida' : 'Encender luz'} ({lightsCount[activeStory.id] ?? 1})
                </button>
                <a
                  href="#voluntariado"
                  className="btn btn-sm btn-primary"
                  onClick={() => setOpenStoryId(null)}
                >
                  Unirme a la Red
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FULLSCREEN FLOATING CITIZEN / WITNESS SUBMISSION WINDOW */}
      {isComposerOpen && (
        <div
          className="story-fullscreen-backdrop"
          onClick={() => setIsComposerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="citizen-composer-title"
        >
          <div
            className="story-fullscreen-window story-composer-window"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="story-window-topbar">
              <div className="story-window-meta">
                <span className="hud-coord-pill">TESTIMONIO CIUDADANO</span>
                <span className="featured-badge">
                  <IconShield size={13} /> Opción Anónima Disponible
                </span>
              </div>

              <button
                type="button"
                className="story-window-close-btn"
                onClick={() => setIsComposerOpen(false)}
                aria-label="Cerrar formulario de historia"
              >
                <IconX size={18} />
                <span>Cerrar</span>
              </button>
            </div>

            <form className="story-composer-form" onSubmit={handlePublishStory}>
              <div className="story-window-scroll-body">
                <div className="story-window-content">
                  <h2 id="citizen-composer-title" className="featured-title">
                    Cuenta tu historia o lo que presenciaste en Loreto
                  </h2>
                  <p className="story-composer-intro">
                    Tu relato aparecerá de inmediato en el carrusel de memoria ciudadana. Si presenciaste un caso de violencia, falta de atención médica o abandono en tu comunidad, también recuerda llamar gratis a la <strong>Línea 100</strong> o <strong>Línea 113</strong>.
                  </p>

                  {formError && (
                    <div className="story-form-error" role="alert">
                      {formError}
                    </div>
                  )}

                  {/* Witness Role Pills */}
                  <div className="form-group">
                    <label>¿Desde qué lugar compartes este relato?</label>
                    <div className="witness-role-pills">
                      {WITNESS_ROLES.map((roleOpt) => (
                        <button
                          key={roleOpt}
                          type="button"
                          className={`witness-role-pill ${formData.role === roleOpt ? 'active' : ''}`}
                          onClick={() => setFormData((prev) => ({ ...prev, role: roleOpt }))}
                        >
                          {roleOpt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Anonymous Switch */}
                  <label className="story-anon-toggle">
                    <input
                      type="checkbox"
                      name="isAnonymous"
                      checked={formData.isAnonymous}
                      onChange={handleFieldChange}
                    />
                    <span>
                      <strong>Publicar de forma anónima</strong> (protege tu identidad; se mostrará como <em>Testimonio anónimo</em>)
                    </span>
                  </label>

                  <div className="form-grid-two">
                    {!formData.isAnonymous && (
                      <div className="form-group">
                        <label htmlFor="citizen-author">Tu nombre o seudónimo</label>
                        <input
                          id="citizen-author"
                          name="author"
                          type="text"
                          className="form-control"
                          placeholder="Ej. María P. / Promotora juvenil"
                          value={formData.author}
                          onChange={handleFieldChange}
                          maxLength={80}
                        />
                      </div>
                    )}

                    <div className={`form-group ${formData.isAnonymous ? 'full-width' : ''}`}>
                      <label htmlFor="citizen-theme">Problemática presenciada</label>
                      <select
                        id="citizen-theme"
                        name="theme"
                        className="form-control"
                        value={formData.theme}
                        onChange={handleFieldChange}
                      >
                        {THEME_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="citizen-province">Provincia o cuenca</label>
                      <select
                        id="citizen-province"
                        name="province"
                        className="form-control"
                        value={formData.province}
                        onChange={handleFieldChange}
                      >
                        {PROVINCE_OPTIONS.map((prov) => (
                          <option key={prov} value={prov}>{prov}</option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="citizen-community">Comunidad, barrio o distrito (opcional)</label>
                      <input
                        id="citizen-community"
                        name="communityDetail"
                        type="text"
                        className="form-control"
                        placeholder="Ej. Zona Baja de Belén / Río Napo"
                        value={formData.communityDetail}
                        onChange={handleFieldChange}
                        maxLength={90}
                      />
                    </div>

                    <div className="form-group full-width">
                      <label htmlFor="citizen-title">Título breve de la historia *</label>
                      <input
                        id="citizen-title"
                        name="title"
                        type="text"
                        className="form-control"
                        placeholder="Ej. Sin médico ni medicinas en la posta de nuestra cuenca"
                        value={formData.title}
                        onChange={handleFieldChange}
                        maxLength={110}
                        required
                      />
                    </div>

                    <div className="form-group full-width">
                      <label htmlFor="citizen-narrative">Tu historia o lo que presenciaste *</label>
                      <textarea
                        id="citizen-narrative"
                        name="narrative"
                        rows={4}
                        className="form-control"
                        placeholder="Describe qué ocurrió, cómo afecta a la comunidad o qué falta por atender..."
                        value={formData.narrative}
                        onChange={handleFieldChange}
                        maxLength={1400}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="citizen-quote">Frase destacada (opcional)</label>
                      <input
                        id="citizen-quote"
                        name="quote"
                        type="text"
                        className="form-control"
                        placeholder="Ej. No queremos promesas, necesitamos brigadas reales."
                        value={formData.quote}
                        onChange={handleFieldChange}
                        maxLength={220}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="citizen-impact">¿Qué solución o ayuda se necesita?</label>
                      <input
                        id="citizen-impact"
                        name="impact"
                        type="text"
                        className="form-control"
                        placeholder="Ej. Dotación fija de TARV y lancha ambulancia"
                        value={formData.impact}
                        onChange={handleFieldChange}
                        maxLength={160}
                      />
                    </div>
                  </div>

                  {/* Real Documentary Photo Selector */}
                  <div className="form-group full-width" style={{ marginTop: '14px' }}>
                    <label>Fotografía real de contexto amazónico</label>
                    <div className="story-photo-picker">
                      {PHOTO_CHOICES.map((photo) => (
                        <button
                          key={photo.key}
                          type="button"
                          className={`story-photo-choice ${formData.imageKey === photo.key ? 'active' : ''}`}
                          onClick={() => setFormData((prev) => ({ ...prev, imageKey: photo.key }))}
                        >
                          <img src={photo.src} alt={photo.label} />
                          <span>{photo.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="story-window-footer">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setIsComposerOpen(false)}
                >
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary btn-sm">
                  Publicar Historia en el Carrusel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
