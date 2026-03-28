import './LoadingState.css';

export default function LoadingState() {
  return (
    <div className="loading-state glass-card animate-fade-in" id="loading-state">
      <div className="loading-header">
        <div className="loading-spinner-large">
          <div className="spinner-ring"></div>
          <span className="spinner-icon">🧠</span>
        </div>
        <div className="loading-text">
          <h3>Analyzing your input...</h3>
          <p>Gemini AI is processing your request</p>
        </div>
      </div>

      {/* Skeleton rows */}
      <div className="skeleton-content">
        <div className="skeleton-row skeleton-title"></div>
        <div className="skeleton-row skeleton-body"></div>
        <div className="skeleton-row skeleton-body short"></div>
        <div className="skeleton-group">
          <div className="skeleton-badge"></div>
          <div className="skeleton-badge"></div>
          <div className="skeleton-badge"></div>
        </div>
        <div className="skeleton-row skeleton-body"></div>
        <div className="skeleton-row skeleton-body short"></div>
      </div>
    </div>
  );
}
