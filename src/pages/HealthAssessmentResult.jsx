import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './HealthAssessmentResult.css';
import { PREDICTION_DISCLAIMER } from '../data/predictionDisclaimer';

const EMERGENCY_NUMBER = '112';

// The prediction comes from the backend API as an array of { condition, confidence, matchedSymptoms }
// If the backend is unreachable, we show a safe fallback.

export default function HealthAssessmentResult() {
  const navigate = useNavigate();
  const location = useLocation();

  // Assessment data passed from SymptomAssessment via navigate state
  const assessment = location.state || {};
  const {
    bodyPart = '',
    symptoms = [],
    duration = '',
    severityScale = 5,
    warningSigns = [],
  } = assessment;

  // Model prediction state
  const [predictions, setPredictions] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // If emergency warning signs were reported, prediction is IRRELEVANT
  const hasEmergency = Array.isArray(warningSigns) && warningSigns.length > 0;

  useEffect(() => {
    if (hasEmergency) {
      setLoading(false);
      return;
    }

    // Call the backend prediction API
    const fetchPrediction = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/predict', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            bodyPart,
            symptoms,
            duration,
            severityScale,
          }),
        });

        if (!response.ok) {
          throw new Error('Prediction service unavailable');
        }

        const data = await response.json();
        setPredictions(data.predictions);
      } catch (err) {
        setError('The prediction service could not be reached. You can still review your assessment below.');
      } finally {
        setLoading(false);
      }
    };

    fetchPrediction();
  }, [bodyPart, symptoms, duration, severityScale, hasEmergency]);

  // ---------- Emergency priority screen ----------
  if (hasEmergency) {
    return (
      <div className="har-page">
        <div className="har-container">
          <div className="har-emergency" role="alert" aria-live="assertive">
            <h1>⚠️ Emergency Warning Signs Reported</h1>
            <p>You reported one or more emergency warning signs during your assessment.</p>
            <p className="har-emergency-number">
              Call <strong>{EMERGENCY_NUMBER}</strong> or go to the nearest emergency department immediately.
            </p>
            <p>Do not wait for a model prediction. This result page is not a substitute for emergency care.</p>
            <a className="har-btn har-btn-emergency" href={`tel:${EMERGENCY_NUMBER}`}>
              Call {EMERGENCY_NUMBER}
            </a>
            <button
              type="button"
              className="har-btn har-btn-secondary"
              onClick={() => navigate('/body-concern')}
            >
              Start a new assessment
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------- Normal result screen ----------
  return (
    <div className="har-page">
      <div className="har-container">
        {/* Header */}
        <div className="har-header">
          <div className="har-step-label">ASSESSMENT COMPLETE</div>
          <h1>
            Results for <span className="har-bodypart">{bodyPart}</span>
          </h1>
          <p className="har-subtitle">Review your symptoms and the possible conditions to discuss with a doctor.</p>
        </div>

        {/* Assessment Summary */}
        <div className="har-card">
          <h2>Your Reported Symptoms</h2>
          <div className="har-chip-list">
            {symptoms.map((s) => (
              <span key={s} className="har-chip">{s}</span>
            ))}
          </div>
          <div className="har-meta">
            <div><strong>Duration:</strong> {duration || 'Not specified'}</div>
            <div><strong>Severity:</strong> {severityScale} / 10</div>
          </div>
        </div>

        {/* Prediction Panel */}
        <div className="har-card har-prediction-card">
          <h2>Possible Conditions</h2>

          {loading && <p className="har-help">Analyzing your symptoms…</p>}

          {error && (
            <div className="har-error">
              <p>{error}</p>
            </div>
          )}

          {predictions && predictions.length > 0 && (
            <>
              <div className="har-disclaimer-banner">
                <strong>Educational model output — not a diagnosis.</strong>
                <p>{PREDICTION_DISCLAIMER.secondary}</p>
              </div>

              <ul className="har-prediction-list">
                {predictions.map((p, i) => (
                  <li key={i} className="har-prediction-item">
                    <div className="har-prediction-header">
                      <span className="har-prediction-name">{p.condition}</span>
                      <span className="har-prediction-confidence">{(p.confidence * 100).toFixed(1)}% model confidence</span>
                    </div>
                    <div className="har-prediction-why">
                      <strong>Why this appears:</strong> {p.matchedSymptoms?.join(', ') || 'Based on reported symptoms.'}
                    </div>
                    {p.specialty && (
                      <div className="har-prediction-specialty">
                        <strong>Suggested specialty:</strong> {p.specialty}
                      </div>
                    )}
                  </li>
                ))}
              </ul>

              <p className="har-help">{PREDICTION_DISCLAIMER.primary}</p>
            </>
          )}

          {predictions && predictions.length === 0 && (
            <p className="har-help">
              No specific conditions were identified from this model. This does not mean you are healthy. Please consult a doctor if symptoms persist.
            </p>
          )}
        </div>

        {/* Next Steps */}
        <div className="har-card">
          <h2>Recommended Next Steps</h2>
          <ul className="har-steps">
            <li>Show this summary to a healthcare professional.</li>
            <li>Describe your symptoms, duration, and severity as accurately as possible.</li>
            <li>If symptoms worsen or new warning signs appear, seek urgent care.</li>
          </ul>
          <p className="har-help">{PREDICTION_DISCLAIMER.severityNotice}</p>
        </div>

        {/* Doctor Finder Placeholder */}
        <div className="har-card har-finder-card">
          <h2>Find Nearby Doctors</h2>
          <p className="har-help">This feature will be available in a future update. You will be able to search for specialists based on your location and the recommended specialty.</p>
        </div>

        {/* Actions */}
        <div className="har-actions">
          <button
            type="button"
            className="har-btn har-btn-secondary"
            onClick={() => navigate(-1)}
          >
            ← Review Assessment
          </button>
          <button
            type="button"
            className="har-btn har-btn-primary"
            onClick={() => navigate('/body-concern')}
          >
            Start New Assessment
          </button>
        </div>

        <p className="har-disclaimer">
          StaySafe is a guidance tool. It does not diagnose conditions and does not replace professional medical assessment.
        </p>
      </div>
    </div>
  );
}