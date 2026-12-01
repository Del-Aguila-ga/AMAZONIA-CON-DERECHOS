import React, { useState, useEffect, useRef } from 'react';
import realBelenPalafitos from '../assets/real-belen-palafitos.jpg';
import realFloatingBelen from '../assets/real/real-floating-belen.jpg';
import realBelenIquitos from '../assets/real/real-belen-iquitos.jpg';
import realIquitosRiver from '../assets/real/real-iquitos-river.jpg';
import realNautaLoreto from '../assets/real/real-nauta-loreto.jpg';
import realColegioAwajun from '../assets/real/real-colegio-awajun.jpg';
import realAwajunWampis from '../assets/real-awajun-wampis.jpg';
import realYurimaguasLancha from '../assets/real/real-yurimaguas-lancha.jpg';
import realRioTigre from '../assets/real-rio-tigre-loreto.jpg';
import { IconMapPin, IconX } from './Icons';

const REAL_PHOTOS = [
  {
    num: '01',
    id: 'belen-palafitos',
    category: 'agua',
    categoryLabel: 'Agua y Fluvial',
    title: 'Puerto y Canoas en Belén, Iquitos',
    location: 'Belén, Provincia de Maynas • Loreto',
    credit: 'Fotografía real • Wikimedia Commons',
    stat: '84.7%',
    statDesc: 'de zonas rurales de Loreto sin red pública de agua potable',
    story:
      'En Belén, la vida cotidiana gira alrededor del río Itaya y Amazonas. Miles de familias transportan agua y alimentos en peque-pekes sin contar con saneamiento básico.',
    image: realBelenPalafitos,
  },
  {
    num: '02',
    id: 'belen-flotante',
    category: 'agua',
    categoryLabel: 'Agua y Fluvial',
    title: 'Viviendas Flotantes sobre el Río',
    location: 'Bajo Belén, Iquitos • Loreto',
    credit: 'Fotografía real • Sascha Grabow (Wikimedia Commons)',
    stat: '81.2%',
    statDesc: 'pobreza multidimensional en áreas rurales amazónicas',
    story:
      'Casas de madera sostenidas sobre troncos de balsa durante la creciente del río. La falta de agua tratada genera altas tasas de parasitosis y anemia infantil.',
    image: realFloatingBelen,
  },
  {
    num: '03',
    id: 'nauta',
    category: 'conectividad',
    categoryLabel: 'Rutas Fluviales',
    title: 'Embarcadero Fluvial de Nauta',
    location: 'Nauta, Provincia de Loreto',
    credit: 'Fotografía real • Wikimedia Commons',
    stat: '8 - 24h',
    statDesc: 'horas de viaje fluvial para llegar a un hospital provincial',
    story:
      'Desde Nauta parten botes hacia el Marañón y Ucayali. Para comunidades alejadas, un traslado médico urgente depende de costear combustible fluvial.',
    image: realNautaLoreto,
  },
  {
    num: '04',
    id: 'colegio-awajun',
    category: 'educacion',
    categoryLabel: 'Niñez y Educación',
    title: 'Aula de Escolares Awajún (EIB)',
    location: 'Comunidad Awajún • Amazonía Peruana',
    credit: 'Fotografía real • Wikimedia Commons',
    stat: '+524',
    statDesc: 'denuncias documentadas por violencia escolar en Condorcanqui',
    story:
      'Estudiantes y docentes en aula bilingüe. Garantizar escuelas y residencias seguras, con psicólogos e intérpretes en lengua originaria, es una deuda urgente del Estado.',
    image: realColegioAwajun,
  },
  {
    num: '05',
    id: 'juventud-awajun',
    category: 'juventud',
    categoryLabel: 'Liderazgo Juvenil',
    title: 'Estudiantes e Interculturalidad Amazónica',
    location: 'Red Juvenil Intercultural • Amazonía',
    credit: 'Fotografía real • UNIA-ADEI (Wikimedia Commons)',
    stat: '100%',
    statDesc: 'juventudes amazónicas promoviendo derechos en lengua materna',
    story:
      'Jóvenes líderes amazónicos fortalecen la educación intercultural bilingüe para que sus comunidades conozcan sus derechos y rompan el silencio frente a cualquier abuso.',
    image: realAwajunWampis,
  },
  {
    num: '06',
    id: 'iquitos-river',
    category: 'agua',
    categoryLabel: 'Vivienda Ribereña',
    title: 'Casa sobre Palafitos en Creciente Amazónica',
    location: 'Ribera de Iquitos • Loreto',
    credit: 'Fotografía real • Wikimedia Commons',
    stat: '5.2%',
    statDesc: 'acceso a red de alcantarillado adecuado en comunidades nativas',
    story:
      'Durante la temporada de creciente, el río cubre las veredas y aísla viviendas enteras, incrementando los riesgos sanitarios en la infancia.',
    image: realIquitosRiver,
  },
  {
    num: '07',
    id: 'yurimaguas-lancha',
    category: 'conectividad',
    categoryLabel: 'Conectividad',
    title: 'Lancha Nocturna en Yurimaguas',
    location: 'Alto Amazonas (Yurimaguas) • Loreto',
    credit: 'Fotografía real • Wikimedia Commons',
    stat: '91%',
    statDesc: 'comunidades nativas rurales sin señal estable ni internet',
    story:
      'Las lanchas navegan de madrugada por los ríos Huallaga y Marañón conectando pueblos que no tienen carreteras ni cobertura telefónica para emergencias.',
    image: realYurimaguasLancha,
  },
  {
    num: '08',
    id: 'belen-sector',
    category: 'agua',
    categoryLabel: 'Infraestructura Urbana',
    title: 'Sector Alto y Bajo Belén, Iquitos',
    location: 'Distrito de Belén • Maynas, Loreto',
    credit: 'Fotografía real • Wikimedia Commons',
    stat: '61.3%',
    statDesc: 'anemia en niñas y niños menores de 3 años en Loreto (ENDES)',
    story:
      'Contraste visible entre la ciudad amazónica y la planicie inundable donde viven miles de familias con brechas históricas en agua segura y nutrición.',
    image: realBelenIquitos,
  },
  {
    num: '09',
    id: 'rio-tigre',
    category: 'conectividad',
    categoryLabel: 'Cuencas y Territorio',
    title: 'Río Tigre en la Selva Baja de Loreto',
    location: 'Cuenca del Río Tigre • Loreto',
    credit: 'Fotografía real • Wikimedia Commons',
    stat: '84.1%',
    statDesc: 'pobreza multidimensional en zonas de cuenca (ENAHO)',
    story:
      'Comunidades ribereñas del Tigre, Pastaza y Corrientes exigen remediación ambiental, agua limpia y brigadas de salud permanentes.',
    image: realRioTigre,
  },
];

export default function LoretoGallery() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedPhoto, setSelectedPhoto] = useState(REAL_PHOTOS[0]);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const trackRef = useRef(null);

  const filters = [
    { id: 'all', label: `Todas (${REAL_PHOTOS.length})` },
    { id: 'agua', label: 'Belén y Agua' },
    { id: 'conectividad', label: 'Ríos y Rutas' },
    { id: 'educacion', label: 'Escuelas' },
    { id: 'juventud', label: 'Juventud' },
  ];

  const filtered =
    activeFilter === 'all'
      ? REAL_PHOTOS
      : REAL_PHOTOS.filter((item) => item.category === activeFilter);

  const handleTrackWheel = (e) => {
    if (!trackRef.current || window.innerWidth < 768) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      trackRef.current.scrollLeft += e.deltaY * 1.4;
    }
  };

  const scrollTrackBy = (px) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: px, behavior: 'smooth' });
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') handleStep(1);
      if (e.key === 'ArrowLeft') handleStep(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleStep = (dir) => {
    const idx = REAL_PHOTOS.findIndex((p) => p.id === selectedPhoto.id);
    const next = (idx + dir + REAL_PHOTOS.length) % REAL_PHOTOS.length;
    setSelectedPhoto(REAL_PHOTOS[next]);
  };

  return (
    <section id="galeria" className="section-padding beauvoir-gallery-section">
      <div className="container">
        <div className="beauvoir-section-top">
          <div>
            <span className="section-kicker">02 · ARCHIVO FOTOGRÁFICO REAL DE LORETO</span>
            <h2 className="section-title">Crónica Visual en Desplazamiento Horizontal</h2>
            <p className="section-subtitle">
              9 fotografías reales documentadas en Belén, Nauta, Yurimaguas, el río Tigre y comunidades Awajún. Desliza horizontalmente o pulsa cualquier escena para inspeccionarla.
            </p>
          </div>

          <div className="beauvoir-track-controls">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => scrollTrackBy(-420)}
              aria-label="Desplazar galería a la izquierda"
            >
              ← Deslizar
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => scrollTrackBy(420)}
              aria-label="Desplazar galería a la derecha"
            >
              Deslizar →
            </button>
          </div>
        </div>

        <div className="expedition-filter-bar">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`expedition-filter-btn ${activeFilter === f.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div
          ref={trackRef}
          className="beauvoir-horizontal-track"
          onWheel={handleTrackWheel}
        >
          {filtered.map((item) => (
            <article
              key={item.id}
              className="beauvoir-slide-card"
              onClick={() => {
                setSelectedPhoto(item);
                setLightboxOpen(true);
              }}
            >
              <div className="slide-card-head">
                <span className="slide-index">{item.num}</span>
                <span className="slide-cat">{item.categoryLabel}</span>
              </div>

              <div className="slide-image-box">
                <img src={item.image} alt={item.title} loading="lazy" />
                <span className="slide-stat-badge">{item.stat}</span>
                <span className="slide-zoom-hint">Ampliar ↗</span>
              </div>

              <div className="slide-card-body">
                <h3>{item.title}</h3>
                <div className="slide-loc">
                  <IconMapPin size={14} /> {item.location}
                </div>
                <p>{item.story}</p>
                <small className="slide-credit">{item.credit}</small>
              </div>
            </article>
          ))}
        </div>
      </div>

      {lightboxOpen && (
        <div
          className="expedition-lightbox-backdrop"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="expedition-lightbox-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close-btn"
              onClick={() => setLightboxOpen(false)}
              aria-label="Cerrar vista ampliada"
            >
              <IconX size={22} />
            </button>

            <img
              src={selectedPhoto.image}
              alt={selectedPhoto.title}
              className="lightbox-full-img"
            />

            <div className="lightbox-caption-footer">
              <div>
                <span className="hud-coord-pill">
                  {selectedPhoto.num} · {selectedPhoto.location} · {selectedPhoto.credit}
                </span>
                <h4>{selectedPhoto.title}</h4>
                <p>
                  <strong>{selectedPhoto.stat}:</strong> {selectedPhoto.statDesc}. {selectedPhoto.story}
                </p>
              </div>
              <div className="lightbox-nav-btns">
                <button type="button" className="btn btn-outline btn-sm" onClick={() => handleStep(-1)}>
                  ← Anterior
                </button>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => handleStep(1)}>
                  Siguiente →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
