import React, { useState } from 'react';
import { STORIES_DATA } from '../data/platformData';
import { IconMapPin, IconUsers, IconHeartPulse, IconChevronRight } from './Icons';

export default function StoriesSection() {
  const [selectedStory, setSelectedStory] = useState(STORIES_DATA[0]);

  return (
    <section id="historias" className="section-padding bg-light">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-kicker">MEMORIA, RESISTENCIA Y DIGNIDAD</span>
          <h2 className="section-title">Historias que Necesitan ser Escuchadas</h2>
          <p className="section-subtitle">
            Detrás de cada cifra de pobreza multidimensional hay rostros, familias y cuencas que resisten al olvido. 
            Escuchar sus voces es el primer acto de justicia.
          </p>
        </div>

        {/* Stories Display Grid */}
        <div className="stories-container-grid">
          {/* Stories Selector Tabs/List */}
          <div className="stories-selector-list">
            {STORIES_DATA.map((story) => {
              const isSelected = selectedStory.id === story.id;
              return (
                <div
                  key={story.id}
                  className={`story-tab-card ${isSelected ? 'active' : ''}`}
                  onClick={() => setSelectedStory(story)}
                >
                  <div className="story-tab-badge">{story.theme}</div>
                  <h3 className="story-tab-title">{story.title}</h3>
                  <div className="story-tab-meta">
                    <span><IconMapPin size={14} /> {story.community}</span>
                    <span className="people-badge">{story.people}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Full Narrative Card */}
          <div className="story-featured-card">
            <div className="story-featured-header">
              <div className="story-header-meta">
                <span className="featured-badge">{selectedStory.theme}</span>
                <span className="featured-people">{selectedStory.people}</span>
              </div>
              <h3 className="featured-title">{selectedStory.title}</h3>
              <div className="featured-author-row">
                <IconUsers size={16} />
                <span>{selectedStory.author} • {selectedStory.community}</span>
              </div>
            </div>

            {/* Quote Block */}
            <blockquote className="featured-quote">
              <p>"{selectedStory.quote}"</p>
            </blockquote>

            {/* Narrative text */}
            <div className="featured-body-text">
              <p>{selectedStory.narrative}</p>
            </div>

            {/* Impact Box */}
            <div className="story-impact-box">
              <div className="impact-icon">
                <IconHeartPulse size={22} />
              </div>
              <div className="impact-info">
                <span className="impact-label">Impacto y Reclamo Colectivo:</span>
                <strong className="impact-value">{selectedStory.impact}</strong>
              </div>
            </div>

            <div className="story-action-footer">
              <span className="footer-prompt">¿Quieres apoyar la labor comunitaria de estas juventudes y lideresas?</span>
              <a href="#voluntariado" className="btn btn-sm btn-primary">
                Unirme a la Red de Voluntariados
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
