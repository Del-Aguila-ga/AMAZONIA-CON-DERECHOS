import React, { useState, useEffect, useRef } from 'react';

const CHAPTERS = [
  { id: 'inicio', code: '01', label: 'Inicio' },
  { id: 'galeria', code: '02', label: 'Galería Real' },
  { id: 'pobreza', code: '03', label: 'Pobreza 5D' },
  { id: 'fuentes', code: '04', label: 'Fuentes' },
  { id: 'condorcanqui', code: '05', label: 'Condorcanqui' },
  { id: 'derechos', code: '06', label: 'Derechos' },
  { id: 'mapa', code: '07', label: 'Mapa Loreto' },
  { id: 'historias', code: '08', label: 'Historias' },
  { id: 'ayuda', code: '09', label: 'Ayuda' },
  { id: 'propuestas', code: '10', label: 'Propuestas' },
  { id: 'voluntariado', code: '11', label: 'Red Juvenil' },
];

export default function TelemetryHUD({ themeMode, onToggleTheme }) {
  const [scrollPct, setScrollPct] = useState(0);
  const [activeChapter, setActiveChapter] = useState('inicio');
  const [audioOn, setAudioOn] = useState(false);

  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.round((window.scrollY / docHeight) * 100)) : 0;
      setScrollPct(pct);

      const triggerPoint = window.scrollY + window.innerHeight * 0.35;
      for (let i = CHAPTERS.length - 1; i >= 0; i--) {
        const el = document.getElementById(CHAPTERS[i].id);
        if (el && el.offsetTop <= triggerPoint) {
          setActiveChapter(CHAPTERS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleAmbientAudio = () => {
    if (audioOn) {
      if (masterGainRef.current && audioCtxRef.current) {
        masterGainRef.current.gain.exponentialRampToValueAtTime(
          0.0001,
          audioCtxRef.current.currentTime + 0.4
        );
        setTimeout(() => {
          audioCtxRef.current?.suspend();
        }, 420);
      }
      setAudioOn(false);
      return;
    }

    try {
      if (!audioCtxRef.current) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioContext();
        audioCtxRef.current = ctx;

        const bufferSize = 2 * ctx.sampleRate;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let lastOut = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          output[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = output[i];
          output[i] *= 2.8;
        }

        const noise = ctx.createBufferSource();
        noise.buffer = noiseBuffer;
        noise.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 340;

        const masterGain = ctx.createGain();
        masterGain.gain.value = 0.001;
        masterGainRef.current = masterGain;

        noise.connect(filter);
        filter.connect(masterGain);
        masterGain.connect(ctx.destination);
        noise.start();
      } else {
        audioCtxRef.current.resume();
      }

      masterGainRef.current.gain.setValueAtTime(0.001, audioCtxRef.current.currentTime);
      masterGainRef.current.gain.exponentialRampToValueAtTime(
        0.16,
        audioCtxRef.current.currentTime + 0.6
      );
      setAudioOn(true);
    } catch {
      setAudioOn(false);
    }
  };

  useEffect(() => {
    return () => {
      audioCtxRef.current?.close();
    };
  }, []);

  const currentObj = CHAPTERS.find((c) => c.id === activeChapter) || CHAPTERS[0];

  return (
    <>
      <div className="telemetry-top-bar" aria-hidden="true">
        <div className="telemetry-top-fill" style={{ width: `${scrollPct}%` }} />
      </div>

      {/* Beauvoir Signature Floating Style Shifter (Desktop & Mobile) */}
      <div className="beauvoir-style-shifter-widget">
        <button
          type="button"
          className="beauvoir-shifter-btn"
          onClick={onToggleTheme}
          title="Cambiar estilo visual (Style Shifter estilo Beauvoir)"
        >
          <span className="shifter-dot" />
          <span>
            {themeMode === 'dark' ? 'ESTILO CLARO' : 'ESTILO OSCURO'}
          </span>
        </button>
      </div>

      {/* Desktop Right-Side Editorial Chapter Index */}
      <aside className="telemetry-chapter-rail" aria-label="Índice editorial por capítulos">
        <div className="rail-meta-readout">
          <span className="rail-code">LORETO // {currentObj.code}</span>
          <span className="rail-pct">{scrollPct}%</span>
        </div>

        <nav className="rail-dots-list">
          {CHAPTERS.map((chap) => {
            const isActive = chap.id === activeChapter;
            return (
              <a
                key={chap.id}
                href={`#${chap.id}`}
                className={`rail-dot-item ${isActive ? 'active' : ''}`}
                title={`${chap.code} — ${chap.label}`}
              >
                <span className="rail-dot-label">{chap.code} · {chap.label}</span>
                <span className="rail-dot-node" />
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          className={`telemetry-audio-btn ${audioOn ? 'playing' : ''}`}
          onClick={toggleAmbientAudio}
          title="Activar o pausar sonido ambiental del río Amazonas"
        >
          <span className="audio-bars">
            <i />
            <i />
            <i />
          </span>
          <span>{audioOn ? 'Río: ON' : 'Audio'}</span>
        </button>
      </aside>
    </>
  );
}
