import React, { useState, useEffect } from 'react';

export default function TelemetryHUD({ themeMode, onToggleTheme }) {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.round((window.scrollY / docHeight) * 100)) : 0;
      setScrollPct(pct);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    </>
  );
}
