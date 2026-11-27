// src/data/symptoms.js
// Reusable symptom / duration / warning-sign data.
// Keeps symptom options contextual to the body part, per StaySafe requirements.

// ---------- Generic symptom options (fallback for any body part) ----------
export const DEFAULT_SYMPTOMS = [
  { id: 'pain',       label: 'Pain or discomfort' },
  { id: 'swelling',   label: 'Swelling' },
  { id: 'itching',    label: 'Itching or irritation' },
  { id: 'numbness',   label: 'Numbness or tingling' },
  { id: 'redness',    label: 'Redness' },
  { id: 'weakness',   label: 'Weakness' },
  { id: 'lump',       label: 'Lump or unusual change' },
  { id: 'other',      label: 'Other symptoms' },
];

// ---------- Body-part-specific overrides ----------
// Keyed by the body-part slug produced by react-muscle-highlighter
// (e.g. "chest", "quadriceps", "abdomen"). Extend as needed.
export const SYMPTOMS_BY_BODY_PART = {
  chest: [
    { id: 'pain',        label: 'Pain or discomfort' },
    { id: 'pressure',    label: 'Pressure' },
    { id: 'tightness',   label: 'Tightness' },
    { id: 'breath',      label: 'Shortness of breath' },
    { id: 'palpitations',label: 'Palpitations' },
    { id: 'cough',       label: 'Cough' },
    { id: 'other',       label: 'Other symptoms' },
  ],
  abdomen: [
    { id: 'pain',       label: 'Pain or discomfort' },
    { id: 'bloating',   label: 'Bloating' },
    { id: 'nausea',     label: 'Nausea or vomiting' },
    { id: 'diarrhea',   label: 'Diarrhea' },
    { id: 'constipation', label: 'Constipation' },
    { id: 'appetite',   label: 'Loss of appetite' },
    { id: 'other',      label: 'Other symptoms' },
  ],
  head: [
    { id: 'pain',       label: 'Headache' },
    { id: 'dizziness',  label: 'Dizziness' },
    { id: 'vision',     label: 'Vision changes' },
    { id: 'confusion',  label: 'Confusion' },
    { id: 'nausea',     label: 'Nausea' },
    { id: 'other',      label: 'Other symptoms' },
  ],
  neck: [
    { id: 'pain',       label: 'Pain or discomfort' },
    { id: 'stiffness',  label: 'Stiffness' },
    { id: 'swelling',   label: 'Swelling' },
    { id: 'difficulty_swallowing', label: 'Difficulty swallowing' },
    { id: 'other',      label: 'Other symptoms' },
  ],
};

export function getSymptomsForBodyPart(bodyPart) {
  if (!bodyPart) return DEFAULT_SYMPTOMS;
  const key = bodyPart.toLowerCase();
  return SYMPTOMS_BY_BODY_PART[key] || DEFAULT_SYMPTOMS;
}

// ---------- Duration options ----------
export const DURATION_OPTIONS = [
  { id: 'just_now',    label: 'Started just now' },
  { id: 'lt_24h',      label: 'Less than 24 hours' },
  { id: '1_3_days',    label: '1–3 days' },
  { id: '4_7_days',    label: '4–7 days' },
  { id: 'gt_week',     label: 'More than a week' },
  { id: 'gt_month',    label: 'More than a month' },
  { id: 'comes_goes',  label: 'Comes and goes' },
];

// ---------- Progression / pattern ----------
export const PROGRESSION_OPTIONS = [
  { id: 'better',  label: 'Getting better' },
  { id: 'same',    label: 'Staying the same' },
  { id: 'worse',   label: 'Getting worse' },
];

export const PATTERN_OPTIONS = [
  { id: 'constant',     label: 'Constant' },
  { id: 'intermittent', label: 'Comes and goes' },
];

export const PREVIOUS_OCCURRENCE_OPTIONS = [
  { id: 'yes', label: 'Yes, this has happened before' },
  { id: 'no',  label: 'No, this is the first time' },
];

// ---------- Emergency warning signs ----------
// Each warning sign is optionally gated by `bodyParts` — if provided, it is only
// shown for those body parts. If `bodyParts` is omitted, it is shown for all.
// These are conservative, red-flag symptoms. Do NOT expand without medical review.
export const WARNING_SIGNS = [
  {
    id: 'chest_pain',
    label: 'Severe or persistent chest pain, pressure, or tightness',
    bodyParts: ['chest'],
  },
  {
    id: 'breathing',
    label: 'Difficulty breathing or shortness of breath at rest',
    bodyParts: ['chest', 'neck', 'head'],
  },
  {
    id: 'stroke',
    label: 'Sudden facial drooping, weakness on one side, or difficulty speaking',
  },
  {
    id: 'bleeding',
    label: 'Severe bleeding that will not stop',
  },
  {
    id: 'rapid_worsening',
    label: 'Sudden severe pain or symptoms that are rapidly worsening',
  },
  {
    id: 'loss_consciousness',
    label: 'Fainting, loss of consciousness, or confusion',
  },
];

export function getWarningSignsForBodyPart(bodyPart) {
  if (!bodyPart) return WARNING_SIGNS;
  const key = bodyPart.toLowerCase();
  return WARNING_SIGNS.filter(
    (w) => !w.bodyParts || w.bodyParts.includes(key)
  );
}