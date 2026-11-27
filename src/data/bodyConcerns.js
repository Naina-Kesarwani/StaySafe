// src/data/bodyConcerns.js

export const DEFAULT_CONCERNS = [
  { id: 'pain',       label: 'Pain' },
  { id: 'swelling',   label: 'Swelling' },
  { id: 'stiffness',  label: 'Stiffness' },
  { id: 'numbness',   label: 'Numbness / Tingling' },
  { id: 'weakness',   label: 'Weakness' },
  { id: 'injury',     label: 'Injury' },
  { id: 'other',      label: 'Other' },
];

export const CONCERNS_BY_BODY_PART = {
  Chest: [
    { id: 'pain',         label: 'Pain' },
    { id: 'pressure',     label: 'Pressure' },
    { id: 'tightness',    label: 'Tightness' },
    { id: 'breath',       label: 'Shortness of breath' },
    { id: 'palpitations', label: 'Palpitations' },
    { id: 'other',        label: 'Other' },
  ],
};

export function getConcernsForBodyPart(bodyPart) {
  return CONCERNS_BY_BODY_PART[bodyPart] || DEFAULT_CONCERNS;
}

export const SEVERITY_OPTIONS = [
  { id: 'mild',     label: 'Mild' },
  { id: 'moderate', label: 'Moderate' },
  { id: 'severe',   label: 'Severe' },
];