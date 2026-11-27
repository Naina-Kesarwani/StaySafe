import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MedicalHistory.css";

function MedicalHistory() {
    const navigate = useNavigate();

    const [conditions, setConditions] = useState([]);
    const [hasAllergies, setHasAllergies] = useState("");
    const [allergyDetails, setAllergyDetails] = useState("");

    const [medicines, setMedicines] = useState([]);
    const [hasMedicines, setHasMedicines] = useState("");

    const [hasSurgery, setHasSurgery] = useState("");
    const [surgeryDetails, setSurgeryDetails] = useState("");

    const [bloodGroup, setBloodGroup] = useState("");
    const [notes, setNotes] = useState("");
    const [otherCondition, setOtherCondition] = useState("");

    const medicalConditions = [
        "Diabetes",
        "Blood Pressure",
        "Asthma",
        "Heart Condition",
        "Thyroid",
        "PCOS/PCOD",
        "Other",
    ];

    // Select / unselect medical condition
    const toggleCondition = (condition) => {
        setConditions((previous) =>
            previous.includes(condition)
                ? previous.filter((item) => item !== condition)
                : [...previous, condition]
        );
    };

    // Add a new medicine
    const addMedicine = () => {
        setMedicines((previous) => [
            ...previous,
            {
                name: "",
                dosage: "",
                frequency: "",
            },
        ]);
    };

    // Update medicine details
    const updateMedicine = (index, field, value) => {
        setMedicines((previous) =>
            previous.map((medicine, medicineIndex) =>
                medicineIndex === index
                    ? { ...medicine, [field]: value }
                    : medicine
            )
        );
    };

    // Remove medicine
    const removeMedicine = (index) => {
        setMedicines((previous) =>
            previous.filter((_, medicineIndex) => medicineIndex !== index)
        );
    };

    // Continue to Health Focus
    const handleNext = () => {
        const medicalData = {
            conditions,
            otherCondition,
            allergies: {
                hasAllergies,
                details: allergyDetails,
            },
            medicines,
            previousSurgery: {
                hasSurgery,
                details: surgeryDetails,
            },
            bloodGroup,
            notes,
        };

        // Temporary: check collected data in browser console
        console.log("Medical History:", medicalData);

        // Go to the next page
        navigate("/health-focus", {
            state: {
                medicalData,
            },
        });
    };

    return (
        <div className="medical-page">
            <div className="medical-container">

                {/* Header */}
                <div className="medical-header">
                    <div className="step-label">STEP 2 OF 5</div>

                    <h1>Your Health Profile</h1>

                    <p>
                        Help StaySafe understand your health so we can provide
                        more relevant safety information.
                    </p>
                </div>

                {/* Medical Conditions */}
                <section className="medical-section">
                    <h2>Medical Conditions</h2>

                    <p className="section-description">
                        Do you currently have any medical conditions?
                    </p>

                    <div className="condition-grid">
                        {medicalConditions.map((condition) => (
                            <button
                                key={condition}
                                type="button"
                                className={`condition-card ${
                                    conditions.includes(condition)
                                        ? "selected"
                                        : ""
                                }`}
                                onClick={() => toggleCondition(condition)}
                            >
                                <span className="condition-check">
                                    {conditions.includes(condition) ? "✓" : ""}
                                </span>

                                {condition}
                            </button>
                        ))}
                    </div>

                    {/* No medical conditions */}
                    <button
                        type="button"
                        className={`none-card ${
                            conditions.length === 0 ? "selected" : ""
                        }`}
                        onClick={() => {
                            setConditions([]);
                            setOtherCondition("");
                        }}
                    >
                        <span className="condition-check">
                            {conditions.length === 0 ? "✓" : ""}
                        </span>

                        No medical conditions
                    </button>

                    {/* Other condition */}
                    {conditions.includes("Other") && (
                        <textarea
                            className="medical-textarea"
                            placeholder="Please describe your medical condition..."
                            value={otherCondition}
                            onChange={(e) =>
                                setOtherCondition(e.target.value)
                            }
                        />
                    )}
                </section>

                {/* Allergies */}
                <section className="medical-section">
                    <h2>Allergies</h2>

                    <p className="section-description">
                        Do you have any known allergies?
                    </p>

                    <div className="choice-row">
                        <button
                            type="button"
                            className={`choice-button ${
                                hasAllergies === "no" ? "selected" : ""
                            }`}
                            onClick={() => {
                                setHasAllergies("no");
                                setAllergyDetails("");
                            }}
                        >
                            No known allergies
                        </button>

                        <button
                            type="button"
                            className={`choice-button ${
                                hasAllergies === "yes" ? "selected" : ""
                            }`}
                            onClick={() => setHasAllergies("yes")}
                        >
                            Yes
                        </button>
                    </div>

                    {hasAllergies === "yes" && (
                        <textarea
                            className="medical-textarea"
                            placeholder="Tell us about your allergies..."
                            value={allergyDetails}
                            onChange={(e) =>
                                setAllergyDetails(e.target.value)
                            }
                        />
                    )}
                </section>

                {/* Current Medicines */}
                <section className="medical-section">
                    <h2>Current Medicines</h2>

                    <p className="section-description">
                        Are you currently taking any medicines?
                    </p>

                    <div className="choice-row">
                        <button
                            type="button"
                            className={`choice-button ${
                                hasMedicines === "no" ? "selected" : ""
                            }`}
                            onClick={() => {
                                setHasMedicines("no");
                                setMedicines([]);
                            }}
                        >
                            No
                        </button>

                        <button
                            type="button"
                            className={`choice-button ${
                                hasMedicines === "yes" ? "selected" : ""
                            }`}
                            onClick={() => {
                                setHasMedicines("yes");

                                if (medicines.length === 0) {
                                    setMedicines([
                                        {
                                            name: "",
                                            dosage: "",
                                            frequency: "",
                                        },
                                    ]);
                                }
                            }}
                        >
                            Yes
                        </button>
                    </div>

                    {hasMedicines === "yes" && (
                        <div className="medicine-list">
                            {medicines.map((medicine, index) => (
                                <div className="medicine-card" key={index}>
                                    <div className="medicine-header">
                                        <span>
                                            Medicine {index + 1}
                                        </span>

                                        {medicines.length > 1 && (
                                            <button
                                                type="button"
                                                className="remove-medicine"
                                                onClick={() =>
                                                    removeMedicine(index)
                                                }
                                            >
                                                Remove
                                            </button>
                                        )}
                                    </div>

                                    <input
                                        type="text"
                                        placeholder="Medicine name"
                                        value={medicine.name}
                                        onChange={(e) =>
                                            updateMedicine(
                                                index,
                                                "name",
                                                e.target.value
                                            )
                                        }
                                    />

                                    <input
                                        type="text"
                                        placeholder="Dosage e.g. 500 mg"
                                        value={medicine.dosage}
                                        onChange={(e) =>
                                            updateMedicine(
                                                index,
                                                "dosage",
                                                e.target.value
                                            )
                                        }
                                    />

                                    <select
                                        value={medicine.frequency}
                                        onChange={(e) =>
                                            updateMedicine(
                                                index,
                                                "frequency",
                                                e.target.value
                                            )
                                        }
                                    >
                                        <option value="">
                                            How often?
                                        </option>

                                        <option value="Once a day">
                                            Once a day
                                        </option>

                                        <option value="Twice a day">
                                            Twice a day
                                        </option>

                                        <option value="Three times a day">
                                            Three times a day
                                        </option>

                                        <option value="As needed">
                                            As needed
                                        </option>

                                        <option value="Other">
                                            Other
                                        </option>
                                    </select>
                                </div>
                            ))}

                            <button
                                type="button"
                                className="add-medicine"
                                onClick={addMedicine}
                            >
                                + Add another medicine
                            </button>
                        </div>
                    )}
                </section>

                {/* Previous Surgery */}
                <section className="medical-section">
                    <h2>Previous Surgery or Hospitalization</h2>

                    <p className="section-description">
                        Have you had any major surgery or hospitalization?
                    </p>

                    <div className="choice-row">
                        <button
                            type="button"
                            className={`choice-button ${
                                hasSurgery === "no" ? "selected" : ""
                            }`}
                            onClick={() => {
                                setHasSurgery("no");
                                setSurgeryDetails("");
                            }}
                        >
                            No
                        </button>

                        <button
                            type="button"
                            className={`choice-button ${
                                hasSurgery === "yes" ? "selected" : ""
                            }`}
                            onClick={() => setHasSurgery("yes")}
                        >
                            Yes
                        </button>
                    </div>

                    {hasSurgery === "yes" && (
                        <textarea
                            className="medical-textarea"
                            placeholder="Briefly describe it..."
                            value={surgeryDetails}
                            onChange={(e) =>
                                setSurgeryDetails(e.target.value)
                            }
                        />
                    )}
                </section>

                {/* Blood Group */}
                <section className="medical-section">
                    <h2>Blood Group</h2>

                    <p className="section-description">
                        Select your blood group if you know it.
                    </p>

                    <div className="blood-grid">
                        {[
                            "A+",
                            "A-",
                            "B+",
                            "B-",
                            "O+",
                            "O-",
                            "AB+",
                            "AB-",
                            "Don't know",
                        ].map((group) => (
                            <button
                                type="button"
                                key={group}
                                className={`blood-button ${
                                    bloodGroup === group ? "selected" : ""
                                }`}
                                onClick={() => setBloodGroup(group)}
                            >
                                {group}
                            </button>
                        ))}
                    </div>
                </section>

                {/* Additional Notes */}
                <section className="medical-section">
                    <h2>Anything else?</h2>

                    <p className="section-description">
                        Add any other important health information. This is
                        optional.
                    </p>

                    <textarea
                        className="medical-textarea"
                        placeholder="Additional health information..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                    />
                </section>

                {/* Continue */}
                <button
                    type="button"
                    className="next-button"
                    onClick={handleNext}
                >
                    Continue
                    <span>→</span>
                </button>
            </div>
        </div>
    );
}

export default MedicalHistory;