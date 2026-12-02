import React, { useState, useEffect } from 'react';
import { useCms } from '../context/CmsContext';
import { IconX, IconShield, IconUsers } from './Icons';

export default function CmsLoginModal() {
  const {
    coordinators,
    loginModalOpen,
    closeCmsLogin,
    loginAsAdmin,
    loginAsCoordinator,
    quickLoginCoordinator,
  } = useCms();

  const [roleTab, setRoleTab] = useState('admin'); // 'admin' | 'coordinator'
  const [adminPassword, setAdminPassword] = useState('');
  const [coordEmail, setCoordEmail] = useState('');
  const [coordPassword, setCoordPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!loginModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeCmsLogin();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [loginModalOpen, closeCmsLogin]);

  if (!loginModalOpen) return null;

  const handleAdminLogin = (e) => {
    e.preventDefault();
    setErrorMsg('');
    const res = loginAsAdmin(adminPassword);
    if (!res.ok) setErrorMsg(res.error);
    else setAdminPassword('');
  };

  const handleCoordLogin = (e) => {
    e.preventDefault();
    setErrorMsg('');
    const res = loginAsCoordinator(coordEmail, coordPassword);
    if (!res.ok) setErrorMsg(res.error);
    else {
      setCoordEmail('');
      setCoordPassword('');
    }
  };

  const statusText = (st) => {
    if (st === 'aprobado') return 'Aprobado';
    if (st === 'pendiente') return 'Pendiente';
    return 'Desaprobado';
  };

  return (
    <div
      className="story-fullscreen-backdrop"
      onClick={closeCmsLogin}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cms-login-title"
    >
      <div
        className="story-fullscreen-window cms-login-window"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="story-window-topbar">
          <div className="story-window-meta">
            <span className="hud-coord-pill">INICIO DE SESIÓN · INTRANET CMS</span>
          </div>
          <button
            type="button"
            className="story-window-close-btn"
            onClick={closeCmsLogin}
            aria-label="Cerrar inicio de sesión"
          >
            <IconX size={18} />
            <span>Cerrar</span>
          </button>
        </div>

        <div className="story-window-scroll-body">
          <div className="story-window-content">
            <h2 id="cms-login-title" className="featured-title">
              Ingresar a la Intranet CMS
            </h2>
            <p className="story-composer-intro">
              Selecciona tu perfil para pasar a la Intranet de gestión. La inscripción de nuevos coordinadores y organizaciones se realiza únicamente desde el formulario público de la web.
            </p>

            <div className="cms-role-selector-tabs">
              <button
                type="button"
                className={`witness-role-pill ${roleTab === 'admin' ? 'active' : ''}`}
                onClick={() => {
                  setErrorMsg('');
                  setRoleTab('admin');
                }}
              >
                <IconShield size={14} /> Administradora (Control Total)
              </button>
              <button
                type="button"
                className={`witness-role-pill ${roleTab === 'coordinator' ? 'active' : ''}`}
                onClick={() => {
                  setErrorMsg('');
                  setRoleTab('coordinator');
                }}
              >
                <IconUsers size={14} /> Coordinador de Actividad / Org
              </button>
            </div>

            {errorMsg && (
              <div className="story-form-error" role="alert">
                {errorMsg}
              </div>
            )}

            {roleTab === 'admin' ? (
              <form onSubmit={handleAdminLogin} className="cms-auth-card">
                <div className="form-group">
                  <label htmlFor="intranet-admin-pass">Clave privada de Administradora *</label>
                  <input
                    id="intranet-admin-pass"
                    type="password"
                    className="form-control"
                    placeholder="Ingresa tu clave privada de creadora"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    required
                  />
                </div>
                <div style={{ marginTop: '14px' }}>
                  <button type="submit" className="btn btn-primary btn-sm">
                    Entrar a la Intranet Admin →
                  </button>
                </div>
              </form>
            ) : (
              <div className="cms-auth-card">
                <form onSubmit={handleCoordLogin}>
                  <div className="form-grid-two">
                    <div className="form-group">
                      <label htmlFor="intranet-coord-email">Correo registrado *</label>
                      <input
                        id="intranet-coord-email"
                        type="email"
                        className="form-control"
                        placeholder="correo@organizacion.pe"
                        value={coordEmail}
                        onChange={(e) => setCoordEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="intranet-coord-pass">Clave de acceso *</label>
                      <input
                        id="intranet-coord-pass"
                        type="password"
                        className="form-control"
                        placeholder="••••••••"
                        value={coordPassword}
                        onChange={(e) => setCoordPassword(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div style={{ marginTop: '14px', display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
                    <button type="submit" className="btn btn-primary btn-sm">
                      Entrar a la Intranet de Coordinador →
                    </button>
                    <a
                      href="#voluntariado"
                      className="cms-register-redirect-link"
                      onClick={closeCmsLogin}
                    >
                      ¿Aún no inscribes tu organización? Ve al formulario público →
                    </a>
                  </div>
                </form>

                <div className="cms-demo-accounts">
                  <span className="cms-demo-title">Cuentas de ejemplo de coordinadores para pruebas:</span>
                  <div className="cms-demo-chips">
                    {coordinators.slice(0, 4).map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        className="cms-demo-chip"
                        onClick={() => quickLoginCoordinator(c.id)}
                      >
                        <strong>{c.name}</strong>
                        <small>
                          {c.orgName} •{' '}
                          <em className={`status-txt ${c.status}`}>{statusText(c.status)}</em>
                        </small>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
