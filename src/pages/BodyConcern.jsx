// src/pages/BodyConcern.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import AnatomyViewer from '../components/AnatomyViewer/AnatomyViewer';
import './BodyConcern.css';

// Concern options
const CONCERN_OPTIONS = [
  { id: 'pain', label: 'Pain' },
  { id: 'swelling', label: 'Swelling' },
  { id: 'stiffness', label: 'Stiffness' },
  { id: 'numbness', label: 'Numbness / Tingling' },
  { id: 'weakness', label: 'Weakness' },
  { id: 'injury', label: 'Injury' },
  { id: 'other', label: 'Other' },
];

const SEVERITY_OPTIONS = [
  { id: 'mild', label: 'Mild' },
  { id: 'moderate', label: 'Moderate' },
  { id: 'severe', label: 'Severe' },
];

function BodyConcern() {
  const navigate = useNavigate();
  const location = useLocation();

  // Get gender from the previous page (HealthFocus)
  const gender = location.state?.gender || 'male';

  // State
  const [view, setView] = useState('front'); // 'front' | 'back'
  const [bodyPart, setBodyPart] = useState(null);
  const [concern, setConcern] = useState(null);
  const [severity, setSeverity] = useState(null);

  // Reset selection when gender changes
  useEffect(() => {
    setBodyPart(null);
    setConcern(null);
    setSeverity(null);
  }, [gender]);

  // Reset selection when switching front/back
  const handleViewChange = (newView) => {
    setView(newView);
    setBodyPart(null);
    setConcern(null);
    setSeverity(null);
  };

  const handlePartSelect = (partSlug) => {
    setBodyPart(partSlug);
    setConcern(null);
    setSeverity(null);
  };

  const canContinue = bodyPart && concern && severity;

  const handleContinue = () => {
    if (!canContinue) return;

    const payload = {
      gender,
      bodyPart,
      concern,
      severity,
    };

    // Pass context to the Symptom Assessment page.
    // Avoid logging health data to the console.
    sessionStorage.setItem('staysafe:bodyConcern', JSON.stringify(payload));
    navigate('/symptom-assessment', { state: payload });
  };

  return (
    <div className="body-concern-page">
      <div className="body-concern-container">
        <div className="body-concern-header">
          <div className="step-label">STEP 4 OF 5</div>
          <h1>Where are you experiencing a concern?</h1>
          <p>Tap a body part on the figure, then pick what you're feeling.</p>
        </div>

        <div className="body-concern-layout">
          {/* LEFT: Anatomy + Front/Back toggle */}
          <div className="anatomy-column">
            <div className="anatomy-toolbar">
              <button
                type="button"
                className={`view-btn ${view === 'front' ? 'active' : ''}`}
                onClick={() => handleViewChange('front')}
              >
                Front
              </button>
              <button
                type="button"
                className={`view-btn ${view === 'back' ? 'active' : ''}`}
                onClick={() => handleViewChange('back')}
              >
                Back
              </button>
            </div>

            <AnatomyViewer
              gender={gender}
              selectedPart={bodyPart}
              onPartSelect={handlePartSelect}
              view={view}
            />
          </div>

          {/* RIGHT: Concern Panel */}
          <div className="panel-column">
            {!bodyPart && (
              <p className="hint">Tap a body part to continue.</p>
            )}

            {bodyPart && (
              <div className="concern-panel">
                <h3 className="concern-title">
                  Concern for: <span>{bodyPart}</span>
                </h3>

                <div className="concern-section">
                  <h4>What are you experiencing?</h4>
                  <div className="concern-options">
                    {CONCERN_OPTIONS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        className={`concern-btn ${concern === c.id ? 'active' : ''}`}
                        onClick={() => setConcern(c.id)}
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>

                {concern && (
                  <div className="concern-section">
                    <h4>How severe is it?</h4>
                    <div className="concern-options">
                      {SEVERITY_OPTIONS.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          className={`severity-btn severity-${s.id} ${severity === s.id ? 'active' : ''}`}
                          onClick={() => setSeverity(s.id)}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              className="health-next-button"
              onClick={handleContinue}
              disabled={!canContinue}
            >
              Continue <span>→</span>
            </button>
          </div>
        </div>

        <p className="disclaimer">
          StaySafe stores what you select as information only. It does not
          diagnose or claim you have any specific condition.
        </p>
      </div>
    </div>
  );
}

export default BodyConcern;