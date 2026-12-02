import React, { useState, useEffect } from 'react';
import { STORIES_DATA } from '../data/platformData';
import CardCarousel from './CardCarousel';
import imgEscuela from '../assets/real/real-colegio-awajun.jpg';
import imgPosta from '../assets/real/real-nauta-loreto.jpg';
import imgJuventud from '../assets/real-awajun-wampis.jpg';
import { IconMapPin, IconUsers, IconHeartPulse, IconX } from './Icons';

const STORY_IMAGES = {
  'madres-cenepa': imgEscuela,
  'travesia-maranon': imgPosta,
  'liderazgo-joven': imgJuventud,
};

export default function StoriesSection() {
  const [openStoryId, setOpenStoryId] = useState(null);
  const [lightsCount, setLightsCount] = useState({
    'madres-cenepa': 148,
    'travesia-maranon': 112,
    'liderazgo-joven': 194,
  });
  const [litMap, setLitMap] = useState({});

  const activeStory = STORIES_DATA.find((s) => s.id === openStoryId) || null;
  const activeIdx = STORIES_DATA.findIndex((s) => s.id === openStoryId);

  const handleLightCandle = (id) => {
    if (litMap[id]) return;
    setLightsCount((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    setLitMap((prev) => ({ ...prev, [id]: true }));
  };

  const stepStory = (dir) => {
    if (activeIdx === -1) return;
    const next = (activeIdx + dir + STORIES_DATA.length) % STORIES_DATA.length;
    setOpenStoryId(STORIES_DATA[next].id);
  };

  // Escape key & lock background scroll when floating fullscreen window is open
  useEffect(() => {
    if (!openStoryId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenStoryId(null);
      if (e.key === 'ArrowRight') stepStory(1);
      if (e.key === 'ArrowLeft') stepStory(-1);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  });

  return (
    <section id="historias" className="section-padding bg-light">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-kicker">08 · MEMORIA, RESISTENCIA Y DIGNIDAD</span>
          <h2 className="section-title">Historias que Necesitan ser Escuchadas</h2>
          <p className="section-subtitle">
            Pulsa sobre cualquier relato flotante para abrir su historia en ventana completa. Escuchar estas voces es el primer acto de justicia.
          </p>
        </div>

        {/* Floating Story Trigger Cards inside Carousel */}
        <CardCarousel itemCount={STORIES_DATA.length} ariaLabel="Relatos y testimonios de Loreto">
          {STORIES_DATA.map((story, idx) => (
            <article
              key={story.id}
              className="floating-story-card"
              onClick={() => setOpenStoryId(story.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setOpenStoryId(story.id)}
            >
              <div className="floating-story-media">
                <img
                  src={STORY_IMAGES[story.id] || imgEscuela}
                  alt={story.title}
                  loading="lazy"
                />
                <span className="floating-story-num">{String(idx + 1).padStart(2, '0')}</span>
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

      {/* FULLSCREEN FLOATING STORY WINDOW (Modal) */}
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
                  RELATO {String(activeIdx + 1).padStart(2, '0')} / {String(STORIES_DATA.length).padStart(2, '0')}
                </span>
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
                  src={STORY_IMAGES[activeStory.id] || imgEscuela}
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
                <button
                  type="button"
                  className={`btn btn-sm ${litMap[activeStory.id] ? 'btn-accent' : 'btn-outline'}`}
                  onClick={() => handleLightCandle(activeStory.id)}
                >
                  🕯️ {litMap[activeStory.id] ? 'Luz encendida' : 'Encender luz'} ({lightsCount[activeStory.id] || 0})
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
    </section>
  );
}
