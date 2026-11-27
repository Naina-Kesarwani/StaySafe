// src/pages/SymptomAssessment.jsx
import React, { useState, useMemo } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import './SymptomAssessment.css';
import {
    getSymptomsForBodyPart,
    DURATION_OPTIONS,
    PROGRESSION_OPTIONS,
    PATTERN_OPTIONS,
    PREVIOUS_OCCURRENCE_OPTIONS,
    getWarningSignsForBodyPart,
} from '../data/symptoms';

// Emergency number for India (per StaySafe requirements)
const EMERGENCY_NUMBER = '112';

const STEPS = [
    { id: 'symptoms', title: 'Main symptom' },
    { id: 'duration', title: 'How long' },
    { id: 'severity', title: 'Severity' },
    { id: 'details', title: 'More details' },
    { id: 'warning', title: 'Safety check' },
];

export default function SymptomAssessment() {
    const navigate = useNavigate();
    const location = useLocation();

    // Pull previously selected context from BodyConcern
    const {
        gender = 'other',
        bodyPart = '',
        concern = '',
        severity: initialSeverity = '',
    } = location.state || {};

    // ---------- Form state ----------
    const [stepIndex, setStepIndex] = useState(0);
    const [symptoms, setSymptoms] = useState([]);
    const [otherSymptom, setOtherSymptom] = useState('');
    const [duration, setDuration] = useState('');
    const [severity, setSeverity] = useState(5); // 1..10
    const [progression, setProgression] = useState('');
    const [pattern, setPattern] = useState('');
    const [previousOccurrence, setPreviousOccurrence] = useState('');
    const [warningSigns, setWarningSigns] = useState([]);
    const [showEmergency, setShowEmergency] = useState(false);
    const [errors, setErrors] = useState({});

    // Contextual data based on the body part
    const symptomOptions = useMemo(() => getSymptomsForBodyPart(bodyPart), [bodyPart]);
    const warningOptions = useMemo(() => getWarningSignsForBodyPart(bodyPart), [bodyPart]);

    // ---------- Validation per step ----------
    const validateStep = (idx) => {
        const e = {};
        const step = STEPS[idx].id;

        if (step === 'symptoms') {
            if (symptoms.length === 0) e.symptoms = 'Please select at least one symptom.';
            if (symptoms.includes('other') && otherSymptom.trim() === '') {
                e.otherSymptom = 'Please describe the other symptom.';
            }
        }
        if (step === 'duration' && !duration) {
            e.duration = 'Please select how long this has been going on.';
        }
        if (step === 'severity') {
            if (typeof severity !== 'number' || severity < 1 || severity > 10) {
                e.severity = 'Please rate the severity from 1 to 10.';
            }
        }
        // details + warning steps are optional / safety-driven — no hard validation
        return e;
    };

    const isStepValid = (idx) => Object.keys(validateStep(idx)).length === 0;

    // ---------- Handlers ----------
    const toggleSymptom = (id) => {
        setSymptoms((prev) =>
            prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
        );
    };

    const toggleWarningSign = (id) => {
        setWarningSigns((prev) =>
            prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
        );
    };

    const handleNext = () => {
        const e = validateStep(stepIndex);
        if (Object.keys(e).length > 0) {
            setErrors(e);
            return;
        }
        setErrors({});

        // After the warning-sign step, check for emergencies
        if (STEPS[stepIndex].id === 'warning') {
            if (warningSigns.length > 0) {
                setShowEmergency(true);
                return;
            }
            handleFinish();
            return;
        }

        setStepIndex((i) => Math.min(i + 1, STEPS.length - 1));
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleBack = () => {
        setErrors({});
        if (stepIndex === 0) {
            // Return to body selection, preserving nothing (user re-selects)
            navigate('/body-concern', { state: { gender } });
            return;
        }
        setStepIndex((i) => Math.max(i - 1, 0));
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

  const handleFinish = () => {
    const payload = {
      gender,
      bodyPart,
      concern,
      severity: initialSeverity,
      symptoms,
      otherSymptom: symptoms.includes('other') ? otherSymptom.trim() : '',
      duration,
      severityScale: severity,
      progression,
      pattern,
      previousOccurrence,
      warningSigns,
      createdAt: new Date().toISOString(),
    };

    // Store in sessionStorage for persistence
    try {
      sessionStorage.setItem('staysafe:symptomAssessment', JSON.stringify(payload));
    } catch (err) {
      console.warn('Could not persist assessment to sessionStorage.');
    }

    // Navigate to the RESULTS page (not health-info)
    navigate('/health-assessment-result', { state: payload });
};

    // ---------- Emergency screen (hard stop) ----------
    if (showEmergency) {
        return (
            <div className="sa-page">
                <div className="sa-container">
                    <div className="sa-emergency" role="alert" aria-live="assertive">
                        <h1>⚠️ This may be a medical emergency</h1>
                        <p>
                            Based on what you've selected, please seek immediate medical
                            attention. Do <strong>not</strong> wait for this questionnaire.
                        </p>
                        <p className="sa-emergency-number">
                            In India, call <strong>{EMERGENCY_NUMBER}</strong> or go to the
                            nearest emergency department now.
                        </p>
                        <ul className="sa-emergency-list">
                            <li>StaySafe cannot rule out an emergency.</li>
                            <li>This tool does not diagnose or provide a safe waiting time.</li>
                            <li>If symptoms worsen, call for help immediately.</li>
                        </ul>
                        <div className="sa-emergency-actions">
                            <a className="sa-btn sa-btn-emergency" href={`tel:${EMERGENCY_NUMBER}`}>
                                Call {EMERGENCY_NUMBER}
                            </a>
                            <button
                                type="button"
                                className="sa-btn sa-btn-secondary"
                                onClick={() => {
                                    setShowEmergency(false);
                                    setWarningSigns([]);
                                }}
                            >
                                I understand — go back and re-check
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // ---------- Missing body part guard ----------
    if (!bodyPart) {
        return (
            <div className="sa-page">
                <div className="sa-container">
                    <div className="sa-missing">
                        <h1>No body part selected</h1>
                        <p>
                            Please go back and select the body part you're concerned about
                            before starting the symptom assessment.
                        </p>
                        <Link to="/body-concern" className="sa-btn sa-btn-primary">
                            ← Back to body selection
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    const currentStep = STEPS[stepIndex];

    // ---------- Render ----------
    return (
        <div className="sa-page">
            <div className="sa-container">
                {/* Header */}
                <div className="sa-header">
                    <div className="sa-step-label">
                        STEP {stepIndex + 1} OF {STEPS.length} · SYMPTOM ASSESSMENT
                    </div>
                    <h1>
                        Assessment for <span className="sa-bodypart">{bodyPart}</span>
                    </h1>
                    <p className="sa-subtitle">
                        Answer a few quick questions. This is not a diagnosis.
                    </p>
                </div>

                {/* Progress bar */}
                <div className="sa-progress" role="progressbar" aria-valuenow={stepIndex + 1} aria-valuemin={1} aria-valuemax={STEPS.length}>
                    <div
                        className="sa-progress-fill"
                        style={{ width: `${((stepIndex + 1) / STEPS.length) * 100}%` }}
                    />
                </div>
                <div className="sa-step-titles">
                    {STEPS.map((s, i) => (
                        <span
                            key={s.id}
                            className={`sa-step-title ${i === stepIndex ? 'active' : ''} ${i < stepIndex ? 'done' : ''}`}
                        >
                            {s.title}
                        </span>
                    ))}
                </div>

                {/* Card */}
                <div className="sa-card">
                    {/* ---------------- STEP 1: Symptoms ---------------- */}
                    {currentStep.id === 'symptoms' && (
                        <section className="sa-section">
                            <h2>What are you experiencing?</h2>
                            <p className="sa-help">Select all that apply.</p>
                            <div className="sa-chip-grid">
                                {symptomOptions.map((s) => (
                                    <button
                                        key={s.id}
                                        type="button"
                                        className={`sa-chip ${symptoms.includes(s.id) ? 'active' : ''}`}
                                        onClick={() => toggleSymptom(s.id)}
                                        aria-pressed={symptoms.includes(s.id)}
                                    >
                                        {s.label}
                                    </button>
                                ))}
                            </div>
                            {errors.symptoms && (
                                <p className="sa-error">{errors.symptoms}</p>
                            )}

                            {symptoms.includes('other') && (
                                <div className="sa-field">
                                    <label htmlFor="otherSymptom">Please describe:</label>
                                    <input
                                        id="otherSymptom"
                                        type="text"
                                        value={otherSymptom}
                                        onChange={(e) => setOtherSymptom(e.target.value)}
                                        placeholder="e.g. burning sensation"
                                        maxLength={120}
                                    />
                                    {errors.otherSymptom && (
                                        <p className="sa-error">{errors.otherSymptom}</p>
                                    )}
                                </div>
                            )}
                        </section>
                    )}

                    {/* ---------------- STEP 2: Duration ---------------- */}
                    {currentStep.id === 'duration' && (
                        <section className="sa-section">
                            <h2>How long has this been going on?</h2>
                            <div className="sa-list">
                                {DURATION_OPTIONS.map((d) => (
                                    <label
                                        key={d.id}
                                        className={`sa-radio ${duration === d.id ? 'active' : ''}`}
                                    >
                                        <input
                                            type="radio"
                                            name="duration"
                                            value={d.id}
                                            checked={duration === d.id}
                                            onChange={() => setDuration(d.id)}
                                        />
                                        <span>{d.label}</span>
                                    </label>
                                ))}
                            </div>
                            {errors.duration && <p className="sa-error">{errors.duration}</p>}
                        </section>
                    )}

                    {/* ---------------- STEP 3: Severity ---------------- */}
                    {currentStep.id === 'severity' && (
                        <section className="sa-section">
                            <h2>How severe does it feel right now?</h2>
                            <p className="sa-help">
                                Rate from 1 (very mild) to 10 (unbearable). This describes your
                                experience only — it is not a diagnosis.
                            </p>

                            <div className="sa-slider-wrap">
                                <input
                                    type="range"
                                    min="1"
                                    max="10"
                                    step="1"
                                    value={severity}
                                    onChange={(e) => setSeverity(Number(e.target.value))}
                                    className="sa-slider"
                                    aria-label="Severity 1 to 10"
                                />
                                <div className="sa-slider-value">
                                    <strong>{severity}</strong> / 10
                                </div>
                            </div>

                            <div className="sa-slider-labels">
                                <span>1–3 Mild</span>
                                <span>4–6 Moderate</span>
                                <span>7–10 Severe</span>
                            </div>

                            {errors.severity && <p className="sa-error">{errors.severity}</p>}
                        </section>
                    )}

                    {/* ---------------- STEP 4: Details ---------------- */}
                    {currentStep.id === 'details' && (
                        <section className="sa-section">
                            <h2>A few more details</h2>

                            <div className="sa-field">
                                <label>Is it getting better, worse, or staying the same?</label>
                                <div className="sa-chip-grid">
                                    {PROGRESSION_OPTIONS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            className={`sa-chip ${progression === p.id ? 'active' : ''}`}
                                            onClick={() => setProgression(p.id)}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="sa-field">
                                <label>Is it constant or does it come and go?</label>
                                <div className="sa-chip-grid">
                                    {PATTERN_OPTIONS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            className={`sa-chip ${pattern === p.id ? 'active' : ''}`}
                                            onClick={() => setPattern(p.id)}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="sa-field">
                                <label>Has this happened before?</label>
                                <div className="sa-chip-grid">
                                    {PREVIOUS_OCCURRENCE_OPTIONS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            className={`sa-chip ${previousOccurrence === p.id ? 'active' : ''}`}
                                            onClick={() => setPreviousOccurrence(p.id)}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <p className="sa-help">
                                These questions are optional and help your care provider
                                understand your situation better.
                            </p>
                        </section>
                    )}

                    {/* ---------------- STEP 5: Warning signs ---------------- */}
                    {currentStep.id === 'warning' && (
                        <section className="sa-section">
                            <h2>Safety check</h2>
                            <p className="sa-help">
                                Please read carefully. If any of these apply to you right now,
                                select them. This will show emergency guidance.
                            </p>
                            <div className="sa-warning-list">
                                {warningOptions.map((w) => (
                                    <label
                                        key={w.id}
                                        className={`sa-warning-item ${warningSigns.includes(w.id) ? 'active' : ''}`}
                                    >
                                        <input
                                            type="checkbox"
                                            checked={warningSigns.includes(w.id)}
                                            onChange={() => toggleWarningSign(w.id)}
                                        />
                                        <span>{w.label}</span>
                                    </label>
                                ))}
                            </div>
                            {warningSigns.length === 0 && (
                                <p className="sa-help sa-help-safe">
                                    If none of these apply, you can continue.
                                </p>
                            )}
                        </section>
                    )}

                    {/* Buttons */}
                    <div className="sa-actions">
                        <button
                            type="button"
                            className="sa-btn sa-btn-secondary"
                            onClick={handleBack}
                        >
                            ← Back
                        </button>

                        <button
                            type="button"
                            className="sa-btn sa-btn-primary"
                            onClick={handleNext}
                            disabled={!isStepValid(stepIndex)}
                        >
                            {stepIndex === STEPS.length - 1 ? 'Finish' : 'Continue'} →
                        </button>
                    </div>
                </div>

                <p className="sa-disclaimer">
                    StaySafe is a guidance tool only. It does not diagnose conditions and
                    does not replace professional medical assessment. In an emergency,
                    call {EMERGENCY_NUMBER}.
                </p>
            </div>
        </div>
    );
}