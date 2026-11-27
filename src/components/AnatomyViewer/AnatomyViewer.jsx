// src/components/AnatomyViewer/AnatomyViewer.jsx
import React from 'react';
import Body from 'react-muscle-highlighter';

// StaySafe color palette
const STAYSAFE_BLUE = '#1d53c2';
const STAYSAFE_ORANGE = '#ff9f00';

export default function AnatomyViewer({
  gender = 'male',
  selectedPart = null,
  onPartSelect,
  view = 'front',
}) {
  // Map the selected part to the library's data format for highlighting
  const bodyData = selectedPart
    ? [{ slug: selectedPart, color: STAYSAFE_ORANGE }]
    : [];

  const handlePress = (part) => {
    // The library returns the base slug (e.g., "chest", "quadriceps")
    if (onPartSelect) {
      onPartSelect(part.slug);
    }
  };

  return (
    <div className="anatomy-viewer">
      <Body
        gender={gender}
        side={view}
        scale={1.5}
        defaultFill={STAYSAFE_BLUE}
        border="#dfdfdf"
        data={bodyData}
        onBodyPartPress={handlePress}
      />
    </div>
  );
}