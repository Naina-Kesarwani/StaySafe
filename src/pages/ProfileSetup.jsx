
import { useState } from "react";
import "./ProfileSetup.css";
import { useNavigate } from "react-router-dom";

function ProfileSetup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    age: "",
    height: "",
    weight: "",
  });

  const [bmi, setBmi] = useState(null);
  const [bmiCategory, setBmiCategory] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear BMI if height or weight is changed
    if (name === "height" || name === "weight") {
      setBmi(null);
      setBmiCategory("");
    }

    setError("");
  };

  const calculateBMI = () => {
    // Check all required fields
    if (
      !formData.name.trim() ||
      !formData.location.trim() ||
      !formData.age ||
      !formData.height ||
      !formData.weight
    ) {
      setError("Please fill in all the details before calculating BMI.");
      return;
    }

    const age = Number(formData.age);
    const height = Number(formData.height);
    const weight = Number(formData.weight);

    if (age < 1 || age > 120) {
      setError("Please enter a valid age.");
      return;
    }

    if (height < 50 || height > 250) {
      setError("Please enter a valid height.");
      return;
    }

    if (weight < 10 || weight > 300) {
      setError("Please enter a valid weight.");
      return;
    }

    // Convert height from cm to meters
    const heightInMeters = height / 100;

    // BMI formula
    const calculatedBMI =
      weight / (heightInMeters * heightInMeters);

    const roundedBMI = calculatedBMI.toFixed(1);

    setBmi(roundedBMI);

    if (calculatedBMI < 18.5) {
      setBmiCategory("Underweight");
    } else if (calculatedBMI < 25) {
      setBmiCategory("Healthy weight");
    } else if (calculatedBMI < 30) {
      setBmiCategory("Overweight");
    } else {
      setBmiCategory("Obesity");
    }

    setError("");
  };

  const handleNext = () => {
    if (!bmi) {
      setError("Please calculate your BMI before continuing.");
      return;
    }

    // Next page will be connected here.
    console.log("Profile completed:", {
      ...formData,
      bmi,
      bmiCategory,
    });
  };

  return (
    <div className="profile-page">
      <div className="profile-card">

        {/* Header */}
        <div className="profile-header">
          <div className="profile-icon">
            👤
          </div>

          <h1>Tell us about you</h1>

          <p>
            Let's set up your StaySafe profile.
          </p>
        </div>

        {/* Form */}
        <div className="profile-form">

          {/* Name */}
          <div className="form-group">
            <label htmlFor="name">
              Full Name
            </label>

            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          {/* Location */}
          <div className="form-group">
            <label htmlFor="location">
              Location
            </label>

            <input
              id="location"
              name="location"
              type="text"
              placeholder="Enter your city"
              value={formData.location}
              onChange={handleChange}
            />
          </div>

          {/* Age */}
          <div className="form-group">
            <label htmlFor="age">
              Age
            </label>

            <input
              id="age"
              name="age"
              type="number"
              min="1"
              max="120"
              placeholder="Enter your age"
              value={formData.age}
              onChange={handleChange}
            />
          </div>

          {/* Height + Weight */}
          <div className="form-row">

            <div className="form-group">
              <label htmlFor="height">
                Height (cm)
              </label>

              <input
                id="height"
                name="height"
                type="number"
                min="50"
                max="250"
                placeholder="e.g. 165"
                value={formData.height}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="weight">
                Weight (kg)
              </label>

              <input
                id="weight"
                name="weight"
                type="number"
                min="10"
                max="300"
                step="0.1"
                placeholder="e.g. 55"
                value={formData.weight}
                onChange={handleChange}
              />
            </div>

          </div>

          {/* Calculate BMI */}
          <button
            type="button"
            className="calculate-button"
            onClick={calculateBMI}
          >
            Calculate BMI
          </button>

          {/* Error */}
          {error && (
            <p className="profile-error">
              {error}
            </p>
          )}

          {/* Result */}
          {bmi && (
            <div className="profile-result">

              <div className="result-title">
                Your Profile
              </div>

              <div className="profile-details">

                <div className="detail-item">
                  <span>Name</span>
                  <strong>{formData.name}</strong>
                </div>

                <div className="detail-item">
                  <span>Location</span>
                  <strong>{formData.location}</strong>
                </div>

                <div className="detail-item">
                  <span>Age</span>
                  <strong>{formData.age} years</strong>
                </div>

                <div className="detail-item">
                  <span>Height</span>
                  <strong>{formData.height} cm</strong>
                </div>

                <div className="detail-item">
                  <span>Weight</span>
                  <strong>{formData.weight} kg</strong>
                </div>

              </div>

              <div className="bmi-result">
                <span>Your BMI</span>

                <strong>{bmi}</strong>

                <div className="bmi-category">
                  {bmiCategory}
                </div>
              </div>

            </div>
          )}

          {/* Next */}
          {/* Next */}
          <button
            type="button"
            className="next-button"
            onClick={() => navigate("/medical-history")}
            disabled={!bmi}
          >
            Next →
          </button>

        </div>
      </div>
    </div>
  );
}

export default ProfileSetup;

