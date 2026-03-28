import { useState, useEffect, useRef } from 'react';
import './VoiceInput.css';

export default function VoiceInput({ onTranscript, isLoading }) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [supported, setSupported] = useState(true);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      let final = '';
      let interim = '';
      for (let i = 0; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          final += result[0].transcript + ' ';
        } else {
          interim += result[0].transcript;
        }
      }
      const full = (final + interim).trim();
      setTranscript(full);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch {}
      }
    };
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
      // Send final transcript
      if (transcript.trim()) {
        onTranscript(transcript.trim());
      }
    } else {
      setTranscript('');
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const useTranscript = () => {
    if (transcript.trim()) {
      onTranscript(transcript.trim());
    }
  };

  if (!supported) {
    return (
      <div className="voice-input voice-unsupported">
        <span className="voice-icon">🎤</span>
        <span className="voice-msg">Voice input not supported in this browser. Try Chrome.</span>
      </div>
    );
  }

  return (
    <div className="voice-input">
      <div className="voice-controls">
        <button
          type="button"
          className={`voice-btn ${isListening ? 'voice-btn-active' : ''}`}
          onClick={toggleListening}
          disabled={isLoading}
          id="voice-record-btn"
          aria-label={isListening ? 'Stop recording' : 'Start recording'}
        >
          {isListening && (
            <span className="voice-pulse-ring"></span>
          )}
          <span className="voice-btn-icon">
            {isListening ? '⏹️' : '🎤'}
          </span>
        </button>
        <div className="voice-info">
          <span className="voice-label">
            {isListening ? 'Listening...' : 'Voice Input'}
          </span>
          <span className="voice-sublabel">
            {isListening
              ? 'Click the button to stop'
              : 'Click to start speaking'}
          </span>
        </div>
      </div>

      {transcript && (
        <div className="voice-transcript">
          <div className="voice-transcript-header">
            <span>📝 Transcript</span>
            {!isListening && (
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                onClick={useTranscript}
                id="use-transcript-btn"
              >
                Use this text ↗
              </button>
            )}
          </div>
          <p className="voice-transcript-text">{transcript}</p>
        </div>
      )}
    </div>
  );
}
