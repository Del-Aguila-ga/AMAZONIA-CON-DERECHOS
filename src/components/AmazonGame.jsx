import React, { useState, useEffect, useRef } from 'react';
import { IconSparkles, IconShield, IconHeartPulse, IconAward, IconCheckCircle2, IconAlertCircle } from './Icons';

// Web Audio API Synthesizer for rich interactive game sounds (no external mp3 files needed)
function playSound(type) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;

    if (type === 'collect') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.exponentialRampToValueAtTime(1046.5, now + 0.15); // C6
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === 'hit') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.linearRampToValueAtTime(80, now + 0.2);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.2);
    } else if (type === 'win') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(554.37, now + 0.1);
      osc.frequency.setValueAtTime(659.25, now + 0.2);
      osc.frequency.setValueAtTime(880, now + 0.3);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      osc.start(now);
      osc.stop(now + 0.5);
    }
  } catch (e) {
    // Audio might be blocked by browser policy until interaction
  }
}

export default function AmazonGame() {
  const [gameState, setGameState] = useState('intro'); // 'intro' | 'playing' | 'gameover' | 'victory'
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [timeLeft, setTimeLeft] = useState(40);
  const [items, setItems] = useState([]);
  const [recentPickup, setRecentPickup] = useState(null);

  const arenaRef = useRef(null);
  const [playerPos, setPlayerPos] = useState({ x: 250, y: 200 });

  // Types of items appearing in the Amazon river game
  const ITEM_TEMPLATES = [
    { type: 'good', name: 'Kit PEP (VIH)', emoji: '💊', points: 30, desc: '¡Profilaxis 72h conseguida!' },
    { type: 'good', name: 'Agua Segura', emoji: '💧', points: 20, desc: '¡Filtro de agua limpia para la comunidad!' },
    { type: 'good', name: 'Escudo Ley 30364', emoji: '🛡️', points: 25, desc: '¡Protección contra la violencia sexual!' },
    { type: 'good', name: 'Libro EIB Awajún', emoji: '📚', points: 20, desc: '¡Educación bilingüe con enfoque de género!' },
    { type: 'good', name: 'Voz Comunitaria', emoji: '🕊️', points: 35, desc: '¡Madres organizadas rompen el silencio!' },
    { type: 'bad', name: 'Contaminación', emoji: '🛢️', points: -15, desc: '¡Río con hidrocarburos! Se pierde 1 vida' },
    { type: 'bad', name: 'Impunidad UGEL', emoji: '🚫', points: -20, desc: '¡Caso archivado injustamente! -1 vida' },
  ];

  // Start game
  const startGame = () => {
    setScore(0);
    setLives(3);
    setTimeLeft(40);
    setItems([]);
    setRecentPickup(null);
    setGameState('playing');
    playSound('win');
  };

  // Game timer loop
  useEffect(() => {
    if (gameState !== 'playing') return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setGameState('victory');
          playSound('win');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState]);

  // Item spawner loop
  useEffect(() => {
    if (gameState !== 'playing') return;

    const spawner = setInterval(() => {
      const template = ITEM_TEMPLATES[Math.floor(Math.random() * ITEM_TEMPLATES.length)];
      const newItem = {
        id: Math.random(),
        ...template,
        x: Math.random() * 80 + 10, // 10% to 90%
        y: Math.random() * 75 + 10, // 10% to 85%
        created: Date.now(),
      };

      setItems((prev) => [...prev.slice(-6), newItem]);
    }, 1100);

    return () => clearInterval(spawner);
  }, [gameState]);

  // Handle Mouse movement inside the river arena (the player is the indigenous girl!)
  const handleArenaMouseMove = (e) => {
    if (gameState !== 'playing' || !arenaRef.current) return;
    const rect = arenaRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setPlayerPos({ x, y });

    // Check collision with items
    items.forEach((item) => {
      const itemPxX = (item.x / 100) * rect.width;
      const itemPxY = (item.y / 100) * rect.height;
      const dist = Math.hypot(x - itemPxX, y - itemPxY);

      if (dist < 42) {
        // Collect!
        if (item.type === 'good') {
          playSound('collect');
          setScore((s) => s + item.points);
          setRecentPickup(`+${item.points} pts: ${item.desc}`);
        } else {
          playSound('hit');
          setLives((l) => {
            const nextL = l - 1;
            if (nextL <= 0) {
              setGameState('gameover');
            }
            return nextL;
          });
          setRecentPickup(`¡Cuidado! ${item.desc}`);
        }

        // Remove collected item
        setItems((prev) => prev.filter((i) => i.id !== item.id));
      }
    });
  };

  return (
    <section id="juego" className="section-padding game-interactive-section">
      <div className="container">
        {/* Decorative Indigenous Motif Ribbon */}
        <div className="indigenous-geometric-bar"></div>

        <div className="section-header text-center">
          <div className="game-kicker-badge">
            <span className="game-badge-pulse"></span>
            🎮 MINIJUEGO INTERACTIVO • MANEJA CON EL MOUSE
          </div>
          <h2 className="section-title text-white">Misión Defensora: El Río de los Derechos</h2>
          <p className="section-subtitle text-light">
            ¡Toma el control con tu cursor! Conviértete en una <strong>niña defensora Awajún y Wampís</strong> que 
            navega por las cuencas de Loreto y Amazonas recolectando kits de salud para el VIH, agua potable y justicia, 
            mientras esquivas la contaminación y la impunidad.
          </p>
        </div>

        {/* Game Main Stage */}
        <div className="game-stage-wrapper">
          {/* Header Bar: Score, Lives, Timer */}
          <div className="game-stats-header">
            <div className="stat-pill score">
              <span className="lbl">PUNTOS:</span>
              <strong className="val">{score}</strong>
            </div>

            <div className="stat-pill lives">
              <span className="lbl">VIDAS:</span>
              <span className="hearts-display">
                {[...Array(3)].map((_, i) => (
                  <span key={i} className={`heart ${i < lives ? 'alive' : 'lost'}`}>
                    ❤️
                  </span>
                ))}
              </span>
            </div>

            <div className="stat-pill timer">
              <span className="lbl">TIEMPO:</span>
              <strong className="val">{timeLeft}s</strong>
            </div>
          </div>

          {/* Interactive River Arena */}
          <div
            ref={arenaRef}
            className={`game-river-arena ${gameState === 'playing' ? 'arena-active' : ''}`}
            onMouseMove={handleArenaMouseMove}
          >
            {/* Background River & Forest Illustration Layer */}
            <div className="arena-jungle-backdrop"></div>
            <div className="arena-river-stream"></div>

            {/* SCREEN 1: INTRO */}
            {gameState === 'intro' && (
              <div className="game-overlay-card">
                <div className="intro-girl-avatar">👧🏽🌿</div>
                <h3>¿Lista para defender los derechos en la cuenca?</h3>
                <p>
                  Mueve tu mouse por el río para guiar a la niña defensora y recolectar:
                </p>
                <div className="game-legend-grid">
                  <div className="legend-item good">
                    <span>💊</span>
                    <div><strong>Kit PEP (VIH):</strong> +30 pts (Tratamiento oportuno de emergencia)</div>
                  </div>
                  <div className="legend-item good">
                    <span>💧</span>
                    <div><strong>Agua Segura:</strong> +20 pts (Erradica la parasitosis infantil)</div>
                  </div>
                  <div className="legend-item good">
                    <span>🛡️</span>
                    <div><strong>Escudo Ley 30364:</strong> +25 pts (Cero violencia a menores)</div>
                  </div>
                  <div className="legend-item bad">
                    <span>🛢️🚫</span>
                    <div><strong>Obstáculos:</strong> Esquiva derrames de petróleo y la impunidad</div>
                  </div>
                </div>

                <button type="button" className="btn btn-primary btn-large game-start-btn" onClick={startGame}>
                  <IconSparkles size={22} /> ¡Comenzar Misión con mi Cursor!
                </button>
              </div>
            )}

            {/* SCREEN 2: ACTIVE GAMEPLAY */}
            {gameState === 'playing' && (
              <>
                {/* Floating Notification / Feedback */}
                {recentPickup && (
                  <div className="game-pickup-toast">
                    {recentPickup}
                  </div>
                )}

                {/* The Player Sprite (Indigenous Girl following mouse inside arena) */}
                <div
                  className="game-player-character"
                  style={{
                    left: `${playerPos.x}px`,
                    top: `${playerPos.y}px`,
                  }}
                >
                  <div className="player-aura"></div>
                  <div className="player-girl-icon">👧🏽</div>
                  <span className="player-name-tag">Defensora Awajún</span>
                </div>

                {/* Floating River Items to Catch */}
                {items.map((item) => (
                  <div
                    key={item.id}
                    className={`river-game-item ${item.type}`}
                    style={{
                      left: `${item.x}%`,
                      top: `${item.y}%`,
                    }}
                  >
                    <span className="item-symbol">{item.emoji}</span>
                    <span className="item-label">{item.name}</span>
                  </div>
                ))}
              </>
            )}

            {/* SCREEN 3: GAME OVER */}
            {gameState === 'gameover' && (
              <div className="game-overlay-card game-over">
                <div className="result-icon">⚠️</div>
                <h3>La cuenca aún enfrenta grandes obstáculos</h3>
                <p>
                  Te quedaste sin vidas al tropezar con la impunidad o la contaminación. En la vida real, 
                  las comunidades de Loreto y Amazonas enfrentan estas dificultades día a día.
                </p>
                <div className="final-score-box">
                  <span>Puntuación lograda:</span>
                  <strong>{score} puntos</strong>
                </div>
                <div className="result-actions">
                  <button type="button" className="btn btn-accent" onClick={startGame}>
                    🔄 Intentar de Nuevo
                  </button>
                  <a href="#voluntariado" className="btn btn-outline-light">
                    Súmate como Voluntario/a
                  </a>
                </div>
              </div>
            )}

            {/* SCREEN 4: VICTORY */}
            {gameState === 'victory' && (
              <div className="game-overlay-card victory">
                <div className="result-icon">🏆</div>
                <span className="victory-badge">¡MISIÓN CUMPLIDA!</span>
                <h3>¡Eres una Gran Lideresa y Defensora Amazónica!</h3>
                <p>
                  Lograste recolectar suministros vitales para las comunidades y llevar la voz de justicia 
                  a las cuencas de Condorcanqui y Loreto.
                </p>
                <div className="final-score-box gold">
                  <span>Puntos de Conciencia Comunitaria:</span>
                  <strong>{score} puntos</strong>
                </div>

                <div className="victory-rank">
                  <IconAward size={24} className="text-gold" />
                  <span>
                    Rango Otorgado: <strong>
                      {score > 250 ? 'Guardiana Territorial de Honor' : 'Promotora de Derechos de la Infancia'}
                    </strong>
                  </span>
                </div>

                <div className="result-actions">
                  <button type="button" className="btn btn-primary" onClick={startGame}>
                    🎮 Jugar Otra Vez
                  </button>
                  <a href="#voluntariado" className="btn btn-accent">
                    Inscribir mi Organización Juvenil
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
