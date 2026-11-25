import React, { useState, useMemo } from 'react';

export default function GlitterRain() {
  const [glitterEnabled, setGlitterEnabled] = useState(true);

  // Pre-generate 45 glitter flakes with different delays, durations, positions, colors and shapes
  const flakes = useMemo(() => {
    const symbols = ['✦', '✨', '★', '•', '◆', '⋆', '✷', '✵'];
    const colors = [
      '#fde047', // bright gold
      '#facc15', // river amber gold
      '#6ee7b7', // jungle emerald
      '#34d399', // bright leaf green
      '#ffffff', // diamond sparkle
      '#fb923c', // terracotta gold
      '#fef08a', // starlight light gold
      '#a7f3d0'  // soft mint
    ];

    return Array.from({ length: 48 }).map((_, i) => ({
      id: i,
      symbol: symbols[i % symbols.length],
      left: Math.random() * 98, // percentage across screen width
      size: Math.random() * 12 + 10, // 10px to 22px
      duration: Math.random() * 4 + 4.5, // 4.5s to 8.5s falling speed
      delay: -(Math.random() * 8), // negative delay so screen is already full of falling glitter
      color: colors[i % colors.length],
      swayDuration: Math.random() * 2 + 2, // 2s to 4s horizontal sway
      opacity: Math.random() * 0.45 + 0.55 // 0.55 to 1.0
    }));
  }, []);

  return (
    <>
      {/* Floating Glitter Toggle Pill */}
      <div className="glitter-control-widget">
        <button
          type="button"
          className={`glitter-toggle-btn ${glitterEnabled ? 'active' : ''}`}
          onClick={() => setGlitterEnabled(!glitterEnabled)}
          title="Activar o desactivar lluvia de brillantina"
        >
          <span className="glitter-icon">✨</span>
          <span className="glitter-text">
            Brillantina: <strong>{glitterEnabled ? 'CAYENDO' : 'PAUSADA'}</strong>
          </span>
        </button>
      </div>

      {/* Glitter Rain Overlay */}
      {glitterEnabled && (
        <div className="glitter-rain-container" aria-hidden="true">
          {flakes.map((f) => (
            <span
              key={f.id}
              className="glitter-flake"
              style={{
                left: `${f.left}%`,
                fontSize: `${f.size}px`,
                color: f.color,
                textShadow: `0 0 8px ${f.color}, 0 0 16px rgba(254, 240, 138, 0.6)`,
                animationDuration: `${f.duration}s, ${f.swayDuration}s`,
                animationDelay: `${f.delay}s, ${f.delay}s`,
                opacity: f.opacity
              }}
            >
              {f.symbol}
            </span>
          ))}
        </div>
      )}
    </>
  );
}
