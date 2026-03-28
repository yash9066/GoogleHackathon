import './Header.css';

export default function Header() {
  return (
    <header className="header" id="app-header">
      <div className="container">
        <div className="header-inner">
          {/* Logo & Brand */}
          <div className="header-brand">
            <div className="header-logo" aria-hidden="true">
              <span className="logo-icon">🌉</span>
              <div className="logo-rings">
                <span className="ring ring-1"></span>
                <span className="ring ring-2"></span>
              </div>
            </div>
            <div className="header-text">
              <h1 className="header-title">INTENTHELPINGBRIDGE</h1>
              <p className="header-tagline">Turning chaos into clarity</p>
            </div>
          </div>

          {/* Status indicator */}
          <div className="header-status">
            <span className="status-dot"></span>
            <span className="status-text">Gemini AI Active</span>
          </div>
        </div>
      </div>
    </header>
  );
}
