import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldCheck,
  Sparkles,
  Sun,
  User,
  X,
} from 'lucide-react';
import './workspace.css';

export default function Workspace({ user, onLogout, onGoHome } = {}) {
  const [mobile, setMobile] = useState(false);
  const [collapsed, setCollapsed] = useState(
    () => localStorage.getItem('axis-sidebar') === 'collapsed'
  );
  const [theme, setTheme] = useState(
    () => localStorage.getItem('axis-theme') || 'light'
  );

  useEffect(() => {
    localStorage.setItem('axis-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('axis-sidebar', collapsed ? 'collapsed' : 'expanded');
  }, [collapsed]);

  const displayName = user?.fullname?.trim() || 'AXIS User';
  const firstName = displayName.split(/\s+/)[0];
  const email = user?.email || 'Personal account';
  const initial = (displayName || email || 'A')[0].toUpperCase();
  const providerLabel =
    user?.provider === 'google' ? 'Google Account' : 'Email & Password';

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  const handleGoHome = (e) => {
    if (onGoHome) {
      e.preventDefault();
      onGoHome();
    }
  };

  return (
    <div
      className={
        'axis-workspace theme-' + theme + (collapsed ? ' is-collapsed' : '')
      }
    >
      <button
        type="button"
        className={'sidebar-overlay ' + (mobile ? 'visible' : '')}
        aria-label="Close navigation"
        onClick={() => setMobile(false)}
      />

      <aside className={'ws-sidebar ' + (mobile ? 'mobile-open' : '')}>
        <div className="sidebar-brand">
          <a
            href="/"
            onClick={handleGoHome}
            className="ws-brand"
            aria-label="AXIS AI home"
          >
            <span className="brand-mark">✳</span>
            <span className="brand-name">
              axis<span> ai</span>
            </span>
          </a>

          <button
            type="button"
            className="icon-button collapse-button"
            onClick={() => setCollapsed(!collapsed)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? (
              <PanelLeftOpen size={17} />
            ) : (
              <PanelLeftClose size={17} />
            )}
          </button>

          <button
            type="button"
            className="icon-button mobile-close"
            onClick={() => setMobile(false)}
            aria-label="Close navigation"
          >
            <X size={18} />
          </button>
        </div>

        <div className="workspace-switch">
          <span className="workspace-avatar">{initial}</span>
          <span className="workspace-name">
            <strong>{firstName}&apos;s workspace</strong>
            <small>Personal workspace</small>
          </span>
        </div>

        <div className="sidebar-scroll">
          <div className="nav-group">
            <div className="nav-heading">WORKSPACE</div>
            <button
              type="button"
              aria-current="page"
              className="nav-item active"
              onClick={() => setMobile(false)}
            >
              <LayoutDashboard size={18} strokeWidth={1.7} aria-hidden="true" />
              <span>Overview</span>
            </button>
          </div>
        </div>

        <div className="sidebar-footer">
          <a className="site-link" href="/" onClick={handleGoHome}>
            <ArrowLeft size={15} />
            <span>Back to website</span>
          </a>

          <div className="profile">
            <div className="profile-avatar">{initial}</div>
            <div className="profile-text">
              <strong>{displayName}</strong>
              <small>{email}</small>
            </div>
            {onLogout && (
              <button
                type="button"
                className="icon-button logout-icon-btn"
                title="Sign out"
                aria-label="Sign out"
                onClick={onLogout}
              >
                <LogOut size={15} />
              </button>
            )}
          </div>
        </div>
      </aside>

      <div className="ws-main">
        <header className="ws-header">
          <button
            type="button"
            className="icon-button mobile-toggle"
            onClick={() => setMobile(true)}
            aria-label="Open navigation"
          >
            <Menu size={20} />
          </button>

          <div className="breadcrumbs">
            <span>Workspace</span>
            <ChevronRight size={14} />
            <strong>Overview</strong>
          </div>

          <div className="header-actions">
            <button
              type="button"
              className="icon-button theme-toggle"
              aria-label={
                theme === 'dark'
                  ? 'Switch to light theme'
                  : 'Switch to dark theme'
              }
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <div className="header-avatar" title={`${displayName} (${email})`}>
              {initial}
            </div>
          </div>
        </header>

        <main className="ws-content">
          <div className="page-intro">
            <div className="page-kicker">
              <span /> YOUR WORKSPACE
            </div>
            <h1>
              {greeting}, {firstName}.
            </h1>
            <p>
              Welcome to your AXIS AI studio. You are signed in and ready to
              begin.
            </p>
          </div>

          <section className="ws-panel">
            <div className="composer-label" style={{ marginBottom: 12 }}>
              <span className="composer-spark">
                <Sparkles size={16} />
              </span>
              <strong>Active session</strong>
              <span className="composer-hint">Authenticated workspace</span>
            </div>

            <div className="metrics" style={{ marginTop: 14 }}>
              <div className="metric-card">
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <User size={14} /> Full name
                </span>
                <strong style={{ fontSize: 16 }}>{displayName}</strong>
              </div>

              <div className="metric-card">
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Mail size={14} /> Email address
                </span>
                <strong
                  style={{
                    fontSize: 15,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {email}
                </strong>
              </div>

              <div className="metric-card">
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <ShieldCheck size={14} /> Sign-in method
                </span>
                <strong style={{ fontSize: 16 }}>{providerLabel}</strong>
              </div>
            </div>

            <div className="settings-actions" style={{ marginTop: 22 }}>
              <button
                type="button"
                className="secondary-button"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              >
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                Switch to {theme === 'dark' ? 'light' : 'dark'} theme
              </button>

              {onLogout && (
                <button
                  type="button"
                  className="secondary-button logout-button"
                  onClick={onLogout}
                >
                  <LogOut size={16} />
                  Sign out
                </button>
              )}
            </div>
          </section>

          <footer className="ws-footer">
            <span>
              AXIS AI <span>·</span> Your work, in motion.
            </span>
            <a href="/" onClick={handleGoHome} style={{ color: 'var(--muted)' }}>
              Main page
            </a>
          </footer>
        </main>
      </div>
    </div>
  );
}
