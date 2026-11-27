
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./HealthFocus.css";

function HealthFocus() {
  const navigate = useNavigate();

  const [gender, setGender] = useState("");

  const handleContinue = () => {
    if (!gender) return;

    navigate("/body-concern", {
      state: {
        gender: gender,
      },
    });
  };

  return (
    <div className="health-focus-page">
      <div className="health-focus-container">

        {/* Header */}
        <div className="health-header">
          <div className="step-label">STEP 3 OF 5</div>

          <h1>Select your gender</h1>

          <p>
            Choose your gender to personalize your StaySafe experience.
          </p>
        </div>

        {/* Gender Options */}
        <div className="gender-options">

          {/* Female */}
          <button
            type="button"
            className={`gender-card ${
              gender === "female" ? "selected" : ""
            }`}
            onClick={() => setGender("female")}
          >
            <div className="gender-icon">♀</div>

            <div className="gender-content">
              <h2>Female</h2>
              <p>Show female anatomy</p>
            </div>

            <div className="gender-check">
              {gender === "female" && "✓"}
            </div>
          </button>

          {/* Male */}
          <button
            type="button"
            className={`gender-card ${
              gender === "male" ? "selected" : ""
            }`}
            onClick={() => setGender("male")}
          >
            <div className="gender-icon">♂</div>

            <div className="gender-content">
              <h2>Male</h2>
              <p>Show male anatomy</p>
            </div>

            <div className="gender-check">
              {gender === "male" && "✓"}
            </div>
          </button>

          {/* Other */}
          <button
            type="button"
            className={`gender-card ${
              gender === "other" ? "selected" : ""
            }`}
            onClick={() => setGender("other")}
          >
            <div className="gender-icon">○</div>

            <div className="gender-content">
              <h2>Other / Prefer not to say</h2>
              <p>Use general anatomy</p>
            </div>

            <div className="gender-check">
              {gender === "other" && "✓"}
            </div>
          </button>

        </div>

        {/* Continue */}
        <button
          type="button"
          className="health-next-button"
          onClick={handleContinue}
          disabled={!gender}
        >
          Continue
          <span>→</span>
        </button>

      </div>
    </div>
  );
}

export default HealthFocus;

