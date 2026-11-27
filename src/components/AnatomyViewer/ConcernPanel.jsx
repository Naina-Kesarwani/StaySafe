import React from 'react';
import { getConcernsForBodyPart, SEVERITY_OPTIONS } from '../../data/bodyConcerns';

export default function ConcernPanel({
  bodyPart,
  concern,
  severity,
  onConcernChange,
  onSeverityChange,
}) {
  if (!bodyPart) return null;

  const concerns = getConcernsForBodyPart(bodyPart);

  return (
    <div className="concern-panel">
      <h3 className="concern-title">
        Concern for: <span>{bodyPart}</span>
      </h3>

      <div className="concern-section">
        <h4>What are you experiencing?</h4>
        <div className="concern-options">
          {concerns.map(c => (
            <button
              key={c.id}
              type="button"
              className={`concern-btn ${concern === c.id ? 'active' : ''}`}
              onClick={() => onConcernChange(c.id)}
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
            {SEVERITY_OPTIONS.map(s => (
              <button
                key={s.id}
                type="button"
                className={`severity-btn severity-${s.id} ${severity === s.id ? 'active' : ''}`}
                onClick={() => onSeverityChange(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}