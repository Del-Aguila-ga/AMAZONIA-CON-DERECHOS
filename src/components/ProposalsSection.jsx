import React, { useState } from 'react';
import { useCms } from '../context/CmsContext';
import { usePersistentDraft } from '../hooks/usePersistentDraft';
import CardCarousel from './CardCarousel';
import { IconThumbsUp, IconCheckCircle2, IconSparkles, IconChevronRight } from './Icons';

export default function ProposalsSection() {
  const { proposals, addProposal, voteProposal } = useCms();
  const [supportedMap, setSupportedMap] = usePersistentDraft('amazonia_supported_proposals_map', {});
  const [newProposalText, setNewProposalText, clearProposalText] = usePersistentDraft('amazonia_draft_proposal_text', '');
  const [newProposalAuthor, setNewProposalAuthor, clearProposalAuthor] = usePersistentDraft('amazonia_draft_proposal_author', '');
  const [submittedFeedback, setSubmittedFeedback] = useState(false);

  const handleSupport = (id) => {
    if (supportedMap[id]) return; // already supported
    voteProposal(id);
    setSupportedMap(prev => ({ ...prev, [id]: true }));
  };

  const handleProposalSubmit = (e) => {
    e.preventDefault();
    if (!newProposalText.trim()) return;

    const newObj = {
      id: `prop-${Date.now()}`,
      title: `${proposals.length + 1}. Propuesta Ciudadana: ${newProposalText.slice(0, 48)}...`,
      summary: newProposalText,
      pillar: 'Propuesta de la Comunidad',
      votes: 1,
      status: 'Recién añadida',
      impact: `Aportada por: ${newProposalAuthor || 'Ciudadano/a Anónimo'}`
    };

    addProposal(newObj);
    setSupportedMap(prev => ({ ...prev, [newObj.id]: true }));
    clearProposalText();
    clearProposalAuthor();
    setSubmittedFeedback(true);
    setTimeout(() => setSubmittedFeedback(false), 4000);
  };

  return (
    <section id="propuestas" className="section-padding bg-light">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-kicker">SOLUCIONES ESTRUCTURALES Y POLÍTICA PÚBLICA</span>
          <h2 className="section-title">Propuestas para una Amazonía con Derechos</h2>
          <p className="section-subtitle">
            Basta de diagnósticos estériles. Estas son 6 propuestas prioritarias nacidas del diálogo con lideresas indígenas, 
            organizaciones de base y especialistas en salud intercultural. <strong>Suma tu respaldo ciudadano en tiempo real</strong>.
          </p>
        </div>

        {/* Proposals Carousel */}
        <CardCarousel itemCount={proposals.length} ariaLabel="Propuestas para una Amazonía con Derechos">
          {proposals.map((prop) => {
            const hasSupported = !!supportedMap[prop.id];

            return (
              <div key={prop.id} className="proposal-card">
                <div className="prop-card-top">
                  <div className="prop-meta-row">
                    <span className="prop-pillar-badge">{prop.pillar}</span>
                    <span className="prop-status-pill">{prop.status}</span>
                  </div>
                  <h3 className="prop-card-title">{prop.title}</h3>
                </div>

                <div className="prop-card-body">
                  <p className="prop-summary">{prop.summary}</p>
                  
                  <div className="prop-impact-box">
                    <strong>🎯 Impacto directo:</strong>
                    <span>{prop.impact}</span>
                  </div>
                </div>

                <div className="prop-card-footer">
                  <div className="prop-votes-count">
                    <span className="votes-num">{prop.votes}</span>
                    <span className="votes-label">respaldos ciudadanos</span>
                  </div>

                  <button
                    type="button"
                    className={`btn-support ${hasSupported ? 'supported' : ''}`}
                    onClick={() => handleSupport(prop.id)}
                    disabled={hasSupported}
                  >
                    {hasSupported ? (
                      <>
                        <IconCheckCircle2 size={16} /> ¡Respaldado!
                      </>
                    ) : (
                      <>
                        <IconThumbsUp size={16} /> Sumar mi respaldo
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </CardCarousel>

        {/* Add Citizen Proposal Interactive Box */}
        <div className="add-proposal-container">
          <div className="add-proposal-header">
            <IconSparkles size={24} className="text-accent" />
            <div>
              <h3>¿Tienes una propuesta o solución para tu comunidad?</h3>
              <p>Envía tu iniciativa para incluirla en la agenda de incidencia de las organizaciones juveniles y comunales.</p>
            </div>
          </div>

          <form onSubmit={handleProposalSubmit} className="add-proposal-form">
            <div className="form-row-two">
              <input 
                type="text" 
                placeholder="Tu nombre o colectivo (opcional)..." 
                value={newProposalAuthor}
                onChange={(e) => setNewProposalAuthor(e.target.value)}
                className="input-field"
              />
              <input 
                type="text" 
                placeholder="Título corto o localidad (ej. Río Santiago, Nieva, Iquitos)..." 
                className="input-field"
              />
            </div>

            <textarea 
              placeholder="Describe detalladamente tu propuesta para garantizar la salud, agua, educación o protección en la Amazonía..."
              value={newProposalText}
              onChange={(e) => setNewProposalText(e.target.value)}
              required
              rows={3}
              className="textarea-field"
            ></textarea>

            <div className="form-submit-row">
              {submittedFeedback && (
                <span className="feedback-success">
                  <IconCheckCircle2 size={18} /> ¡Propuesta agregada exitosamente a la plataforma!
                </span>
              )}
              <button type="submit" className="btn btn-primary ml-auto">
                Publicar Propuesta Comunitaria <IconChevronRight size={18} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
