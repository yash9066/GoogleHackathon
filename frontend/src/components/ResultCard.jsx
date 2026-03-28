import './ResultCard.css';

const URGENCY_CONFIG = {
  low:      { emoji: '🟢', label: 'Low',      className: 'badge-low' },
  medium:   { emoji: '🟡', label: 'Medium',   className: 'badge-medium' },
  high:     { emoji: '🟠', label: 'High',     className: 'badge-high' },
  critical: { emoji: '🔴', label: 'Critical', className: 'badge-critical' },
};

const INTENT_ICONS = {
  medical:        '🏥',
  traffic:        '🚗',
  disaster:       '🌪️',
  fire:           '🔥',
  legal:          '⚖️',
  mental_health:  '🧠',
  violence:       '🚨',
  environmental:  '🌿',
  infrastructure: '🏗️',
  general:        '📋',
};

export default function ResultCard({ data }) {
  const urgency = URGENCY_CONFIG[data.urgency_level] || URGENCY_CONFIG.low;
  const intentIcon = INTENT_ICONS[data.intent] || '📋';
  const confidencePercent = Math.round(data.confidence_score * 100);

  const entities = data.extracted_entities || {};
  const allEntities = [
    ...((entities.people || []).map(e => ({ value: e, type: 'person' }))),
    ...((entities.locations || []).map(e => ({ value: e, type: 'location' }))),
    ...((entities.conditions || []).map(e => ({ value: e, type: 'condition' }))),
    ...((entities.resources || []).map(e => ({ value: e, type: 'resource' }))),
    ...((entities.timestamps || []).map(e => ({ value: e, type: 'time' }))),
  ];

  return (
    <div className={`result-card glass-card animate-fade-in-up urgency-${data.urgency_level}`} id="result-card">
      {/* Header Row */}
      <div className="result-header">
        <div className="result-intent">
          <span className="intent-icon">{intentIcon}</span>
          <span className="intent-label">{data.intent?.replace('_', ' ')}</span>
        </div>
        <span className={`badge ${urgency.className}`}>
          {urgency.emoji} {urgency.label}
        </span>
      </div>

      {/* Summary */}
      {data.summary && (
        <div className="result-summary">
          <p>{data.summary}</p>
        </div>
      )}

      {/* Confidence Bar */}
      <div className="confidence-section">
        <div className="confidence-header">
          <span className="confidence-label">Confidence</span>
          <span className="confidence-value">{confidencePercent}%</span>
        </div>
        <div className="confidence-track">
          <div
            className="confidence-fill"
            style={{ width: `${confidencePercent}%` }}
          />
        </div>
      </div>

      {/* Extracted Entities */}
      {allEntities.length > 0 && (
        <div className="result-section">
          <h3 className="section-title">
            <span>🔍</span> Extracted Entities
          </h3>
          <div className="entity-tags">
            {allEntities.map((ent, i) => (
              <span key={i} className="badge badge-entity" title={ent.type}>
                {ent.type === 'person' && '👤'}
                {ent.type === 'location' && '📍'}
                {ent.type === 'condition' && '💊'}
                {ent.type === 'resource' && '🔧'}
                {ent.type === 'time' && '🕐'}
                {ent.value}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Recommended Actions */}
      {Array.isArray(data.recommended_actions) && data.recommended_actions.length > 0 && (
        <div className="result-section">
          <h3 className="section-title">
            <span>✅</span> Recommended Actions
          </h3>
          <ol className="actions-list stagger-children">
            {data.recommended_actions.map((action, i) => (
              <li key={i} className="action-item animate-fade-in-up">
                <span className="action-number">{i + 1}</span>
                <span className="action-text">{action}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Required Services */}
      {Array.isArray(data.required_services) && data.required_services.length > 0 && (
        <div className="result-section">
          <h3 className="section-title">
            <span>🚑</span> Required Services
          </h3>
          <div className="services-list">
            {data.required_services.map((svc, i) => (
              <span key={i} className="badge badge-service">
                {svc.replace('_', ' ')}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Clarifying Questions */}
      {Array.isArray(data.clarifying_questions) && data.clarifying_questions.length > 0 && (
        <div className="result-section clarifying-section">
          <h3 className="section-title">
            <span>❓</span> Clarifying Questions
          </h3>
          <ul className="questions-list">
            {data.clarifying_questions.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
