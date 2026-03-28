import { useState } from 'react';
import Header from './components/Header';
import InputForm from './components/InputForm';
import VoiceInput from './components/VoiceInput';
import ResultCard from './components/ResultCard';
import LoadingState from './components/LoadingState';
import './App.css';

// Use the environment variable if defined, otherwise fallback to local backend for development
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export default function App() {
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [voiceText, setVoiceText] = useState('');
  const [activeTab, setActiveTab] = useState('text'); // 'text' | 'voice'

  const handleSubmit = async (formData, e) => {
    e?.preventDefault?.(); // Prevent any form submission reloads
    
    console.log("🚀 Requesting analysis...", formData);
    setIsLoading(true);
    setError(null);
    setResult(null);

    // Merge voice transcript if present
    const payload = {
      ...formData,
      voice_text: voiceText || formData.voice_text || null,
    };

    try {
      const res = await fetch(`${API_URL}/api/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      console.log("📡 Response status:", res.status);

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        console.error("❌ Backend error details:", errData);
        throw new Error(errData.detail || `Server error: ${res.status}`);
      }

      const data = await res.json();
      console.log("✅ Analysis complete:", data);
      setResult(data);
    } catch (err) {
      console.error("🛑 Request failed:", err);
      setError(err.message || 'Failed to connect to the server. Is the backend running?');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVoiceTranscript = (transcript) => {
    setVoiceText(transcript);
  };

  return (
    <div className="app">
      <Header />

      <main className="app-main container">
        {/* ── Input Section ─────────────────────────────────── */}
        <section className="input-section section" id="input-section">
          <div className="glass-card">
            {/* Tab switcher */}
            <div className="input-tabs" role="tablist">
              <button
                type="button"
                className={`tab-btn ${activeTab === 'text' ? 'tab-active' : ''}`}
                onClick={() => setActiveTab('text')}
                role="tab"
                aria-selected={activeTab === 'text'}
                id="tab-text"
              >
                <span>📝</span> Text & Image
              </button>
              <button
                type="button"
                className={`tab-btn ${activeTab === 'voice' ? 'tab-active' : ''}`}
                onClick={() => setActiveTab('voice')}
                role="tab"
                aria-selected={activeTab === 'voice'}
                id="tab-voice"
              >
                <span>🎤</span> Voice
              </button>
            </div>

            {/* Tab content */}
            <div className="tab-content">
              {activeTab === 'text' && (
                <InputForm onSubmit={handleSubmit} isLoading={isLoading} />
              )}
              {activeTab === 'voice' && (
                <div className="voice-tab-content">
                  <VoiceInput
                    onTranscript={handleVoiceTranscript}
                    isLoading={isLoading}
                  />
                  {voiceText && (
                    <button
                      type="button"
                      className="btn btn-primary btn-lg submit-btn"
                      onClick={() => handleSubmit({ text: voiceText })}
                      disabled={isLoading}
                      id="voice-analyze-btn"
                    >
                      {isLoading ? (
                        <>
                          <span className="spinner"></span>
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <span>🔍</span>
                          Analyze Voice Input
                        </>
                      )}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ── Error ─────────────────────────────────────────── */}
        {error && (
          <div className="error-toast" role="alert" id="error-toast">
            <span>⚠️</span>
            <span>{error}</span>
            <button type="button" onClick={() => setError(null)} aria-label="Dismiss error">✕</button>
          </div>
        )}

        {/* ── Results Section ───────────────────────────────── */}
        <section className="results-section section" id="results-section">
          {isLoading && <LoadingState />}

          {result && !isLoading && (
            <>
              <div className="results-header">
                <h2>Analysis Results</h2>
                <div className="results-divider" />
              </div>
              <ResultCard data={result} />
            </>
          )}

          {!result && !isLoading && (
            <div className="empty-state">
              <div className="empty-state-icon">🌉</div>
              <h3>Ready to help</h3>
              <p>
                Describe a situation, upload an image, or use voice input.
                INTENTHELPINGBRIDGE will analyze it and provide structured,
                actionable guidance.
              </p>
            </div>
          )}
        </section>
      </main>

      <footer className="app-footer">
        Powered by <span>Google Gemini AI</span> · Built for social impact
      </footer>
    </div>
  );
}
