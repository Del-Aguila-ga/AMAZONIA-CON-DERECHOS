import React, { useState, useEffect, useRef } from 'react';

export default function IndigenousGirlCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isClicking, setIsClicking] = useState(false);
  const [isOverGame, setIsOverGame] = useState(false);
  const [particles, setParticles] = useState([]);
  const particleIdRef = useRef(0);

  useEffect(() => {
    let throttleTimer = null;

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      setPos({ x: clientX, y: clientY });

      // Detect if mouse is over interactive game
      const target = e.target;
      const overGame = !!(target && (
        target.closest('#juego') || 
        target.closest('.game-river-arena') || 
        target.closest('.game-stage-wrapper')
      ));
      setIsOverGame(overGame);

      if (overGame) return;

      // Spawn subtle glowing trail particles
      if (!throttleTimer) {
        throttleTimer = setTimeout(() => {
          throttleTimer = null;
        }, 55);

        const newParticle = {
          id: particleIdRef.current++,
          x: clientX,
          y: clientY,
          emoji: Math.random() > 0.5 ? '🍃' : '✨',
          size: Math.random() * 8 + 12,
        };

        setParticles((prev) => [...prev.slice(-10), newParticle]);
      }
    };

    const handleMouseDown = (e) => {
      setIsClicking(true);

      // On button or screen click, spawn cheerful burst particles
      const burstItems = ['✨', '⭐', '🌸', '💫'];
      const clickBurst = burstItems.map((symbol, idx) => ({
        id: particleIdRef.current++,
        x: e.clientX + (Math.random() * 24 - 12),
        y: e.clientY + (Math.random() * 24 - 12),
        emoji: symbol,
        size: 16,
      }));

      setParticles((prev) => [...prev.slice(-8), ...clickBurst]);
    };

    const handleMouseUp = () => {
      // Keep click jump animation visible for a moment
      setTimeout(() => {
        setIsClicking(false);
      }, 180);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  // Clean up particles
  useEffect(() => {
    if (particles.length === 0) return;
    const timer = setTimeout(() => {
      setParticles((prev) => prev.slice(1));
    }, 550);
    return () => clearTimeout(timer);
  }, [particles]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* ALWAYS VISIBLE BUTTON WITH ARROW POINTING UPWARDS (Scroll to top) */}
      <div className="scroll-top-widget-always">
        <button
          type="button"
          className="scroll-top-arrow-btn"
          onClick={scrollToTop}
          title="Volver hacia arriba (Inicio)"
          aria-label="Volver hacia arriba"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="arrow-up-icon"
          >
            <path d="M12 19V5" />
            <path d="m5 12 7-7 7 7" />
          </svg>
          <span className="arrow-btn-text">SUBIR</span>
        </button>
      </div>

      {/* Indigenous Girl Cursor Sprite (Completely hidden when hovering over the interactive game) */}
      {!isOverGame && (
        <div className="indigenous-cursor-container" aria-hidden="true">
          {/* Sparkle and Leaf Particles */}
          {particles.map((p) => (
            <span
              key={p.id}
              className="cursor-trail-particle"
              style={{
                left: `${p.x}px`,
                top: `${p.y}px`,
                fontSize: `${p.size}px`,
              }}
            >
              {p.emoji}
            </span>
          ))}

          {/* Girl Character Cursor Element */}
          <div
            className="girl-cursor-sprite"
            style={{
              transform: `translate3d(${pos.x - 12}px, ${pos.y - 10}px, 0)`,
            }}
          >
            {/* Inner animation wrapper that jumps and bows when clicking */}
            <div className={`girl-action-wrapper ${isClicking ? 'is-clicking' : ''}`}>
              {/* SVG Illustration of Indigenous Amazonian Girl */}
              <svg
                width="46"
                height="50"
                viewBox="0 0 46 50"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="girl-svg"
              >
                {/* Pointer Tip Sparkle */}
                <circle cx="12" cy="10" r="4.5" fill="#FFE066" className="pointer-glow" />
                <circle cx="12" cy="10" r="2.2" fill="#FFFFFF" />

                {/* Feather / Tawas Crown on Head */}
                <path d="M24 6 C24 1, 29 0, 31 4 C31 8, 27 9, 25 10 Z" fill="#EF4444" />
                <path d="M27 8 C27 2, 33 2, 34 6 C33 9, 30 10, 28 11 Z" fill="#F59E0B" />
                <path d="M21 9 C20 4, 25 3, 26 7 C25 9, 23 10, 22 11 Z" fill="#10B981" />

                {/* Hair Behind */}
                <path
                  d="M17 14 C15 22, 16 32, 19 36 C22 32, 21 22, 22 14 Z"
                  fill="#1C1917"
                />
                <path
                  d="M33 14 C35 22, 34 32, 31 36 C28 32, 29 22, 28 14 Z"
                  fill="#1C1917"
                />

                {/* Head / Face */}
                <circle cx="25" cy="19" r="9" fill="#B46A42" />

                {/* Traditional Woven Headband (Vincha Kené / Awajún) */}
                <rect x="16" y="13" width="18" height="3.5" rx="1.5" fill="#EF4444" />
                <line x1="18" y1="14.8" x2="32" y2="14.8" stroke="#FDE047" strokeWidth="1.2" strokeDasharray="2 1.5" />

                {/* Hair Front */}
                <path
                  d="M16 16 C18 13, 22 12, 25 12 C28 12, 32 13, 34 16 C33 14, 29 13, 25 13 C21 13, 17 14, 16 16 Z"
                  fill="#1C1917"
                />

                {/* Eyes */}
                <ellipse cx="22" cy="19" rx="1.3" ry="1.7" fill="#1C1917" />
                <ellipse cx="28" cy="19" rx="1.3" ry="1.7" fill="#1C1917" />
                <circle cx="21.6" cy="18.5" r="0.5" fill="#FFFFFF" />
                <circle cx="27.6" cy="18.5" r="0.5" fill="#FFFFFF" />

                {/* Traditional Facial Paint (Achiote geometric marks) */}
                <circle cx="19" cy="21" r="0.9" fill="#DC2626" />
                <circle cx="20.5" cy="22" r="0.9" fill="#DC2626" />
                <circle cx="31" cy="21" r="0.9" fill="#DC2626" />
                <circle cx="29.5" cy="22" r="0.9" fill="#DC2626" />

                {/* Gentle Smile */}
                <path d="M23 23 Q25 25 27 23" stroke="#5E2A12" strokeWidth="1" strokeLinecap="round" />

                {/* Multi-layered Beaded Necklace (Shakáp) */}
                <path d="M19 28 Q25 32 31 28" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M20 30 Q25 34 30 30" stroke="#06B6D4" strokeWidth="1.8" strokeLinecap="round" />

                {/* Traditional Dress (Tarachi / Pampa) */}
                <path
                  d="M18 31 L15 44 C15 45, 35 45, 35 44 L32 31 Z"
                  fill="#DC2626"
                />
                {/* Pattern on Dress */}
                <path
                  d="M17 38 L33 38"
                  stroke="#FDE047"
                  strokeWidth="1.5"
                  strokeDasharray="3 2"
                />

                {/* Reaching Pointer Arm / Hand pointing towards (12, 10) */}
                <path
                  d="M18 32 C14 26, 12 18, 12 11"
                  stroke="#B46A42"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="11" r="2" fill="#B46A42" />

                {/* Flower / Leaf in Hand */}
                <path d="M9 7 C11 9, 12 11, 13 8 C15 10, 11 12, 9 7 Z" fill="#10B981" />
              </svg>

              {/* Click Ripple Effect */}
              {isClicking && <div className="cursor-click-wave"></div>}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
