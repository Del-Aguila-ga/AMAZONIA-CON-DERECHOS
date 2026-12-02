import React, { useRef, useState, useEffect, useCallback } from 'react';

export default function CardCarousel({
  children,
  itemCount = 0,
  ariaLabel = 'Carrusel de tarjetas',
  compact = false,
}) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(itemCount > 1);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);

    const cards = el.children;
    if (cards && cards.length > 0) {
      const cardStep = cards[0].getBoundingClientRect().width + 18;
      if (cardStep > 0) {
        const idx = Math.min(
          cards.length - 1,
          Math.max(0, Math.round(el.scrollLeft / cardStep))
        );
        setActiveIndex(idx);
      }
    }
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => window.removeEventListener('resize', updateScrollState);
  }, [itemCount, updateScrollState]);

  const scrollByCard = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.children[0];
    const step = firstCard ? firstCard.getBoundingClientRect().width + 18 : 340;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const scrollToIndex = (idx) => {
    const el = trackRef.current;
    if (!el || !el.children[idx]) return;
    el.scrollTo({
      left: el.children[idx].offsetLeft - el.offsetLeft,
      behavior: 'smooth',
    });
  };

  return (
    <div className={`card-carousel-shell ${compact ? 'is-compact' : ''}`} role="region" aria-label={ariaLabel}>
      <div className="carousel-controls-header">
        <span className="carousel-counter">
          {String(activeIndex + 1).padStart(2, '0')} / {String(Math.max(1, itemCount)).padStart(2, '0')} • Desliza ↔
        </span>
        <div className="carousel-nav-arrows">
          <button
            type="button"
            className="carousel-arrow-btn"
            onClick={() => scrollByCard(-1)}
            disabled={!canPrev}
            aria-label="Tarjeta anterior"
          >
            ←
          </button>
          <button
            type="button"
            className="carousel-arrow-btn"
            onClick={() => scrollByCard(1)}
            disabled={!canNext}
            aria-label="Siguiente tarjeta"
          >
            →
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="card-carousel-track"
        onScroll={updateScrollState}
      >
        {children}
      </div>

      {itemCount > 1 && (
        <div className="carousel-dots-row" role="tablist" aria-label="Indicadores de carrusel">
          {Array.from({ length: itemCount }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Ir a tarjeta ${idx + 1}`}
              className={`carousel-dot-pill ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => scrollToIndex(idx)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
