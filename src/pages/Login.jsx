
import { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
function Login() {
    const navigate = useNavigate();
    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState("");
    const [demoOtp, setDemoOtp] = useState("");
    const [otpSent, setOtpSent] = useState(false);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const sendOTP = () => {
        if (phone.length !== 10) {
            setMessage("Please enter a valid 10-digit phone number.");
            return;
        }

        setLoading(true);
        setMessage("");

        // Generate a random 6-digit demo OTP
        const generatedOtp = Math.floor(
            100000 + Math.random() * 900000
        ).toString();

        setTimeout(() => {
            setDemoOtp(generatedOtp);
            setOtpSent(true);
            setMessage("OTP generated successfully!");
            setLoading(false);
        }, 700);
    };

    const verifyOTP = () => {
        if (otp.length !== 6) {
            setMessage("Please enter the 6-digit OTP.");
            return;
        }

        setLoading(true);
        setMessage("");

        setTimeout(() => {
            if (otp === demoOtp) {
                setMessage("Login successful! 🎉");

                setTimeout(() => {
                    navigate("/profile-setup");
                }, 500);
            } else {
                setMessage("Invalid OTP. Please check and try again.");
            }

            setLoading(false);
        }, 500);
    };

    const resendOTP = () => {
        setOtp("");
        setMessage("");

        const generatedOtp = Math.floor(
            100000 + Math.random() * 900000
        ).toString();

        setDemoOtp(generatedOtp);
        setMessage("New OTP generated successfully!");
    };

    return (
        <div className="login-page">
            <div className="login-card">

                <div className="login-header">
                    <div className="brand-mark">
                        ✓
                    </div>

                    <h1>StaySafe</h1>

                    <p>
                        Find a place you can feel at home.
                    </p>
                </div>

                {!otpSent ? (
                    <div className="login-form">

                        <label htmlFor="phone">
                            Phone Number
                        </label>

                        <div className="phone-input">
                            <span>+91</span>

                            <input
                                id="phone"
                                type="tel"
                                inputMode="numeric"
                                placeholder="Enter 10-digit number"
                                value={phone}
                                onChange={(e) =>
                                    setPhone(
                                        e.target.value
                                            .replace(/\D/g, "")
                                            .slice(0, 10)
                                    )
                                }
                            />
                        </div>

                        <p className="helper-text">
                            We'll use your number to verify your account.
                        </p>

                        <button
                            type="button"
                            onClick={sendOTP}
                            disabled={loading}
                        >
                            {loading ? "Generating OTP..." : "Continue"}
                        </button>

                    </div>
                ) : (
                    <div className="login-form">

                        <div className="otp-heading">
                            <h2>Verify your number</h2>

                            <p>
                                Enter the 6-digit OTP generated for
                                <strong> +91 {phone}</strong>
                            </p>
                        </div>

                        <label htmlFor="otp">
                            Verification Code
                        </label>

                        <input
                            id="otp"
                            className="otp-input"
                            type="text"
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            placeholder="000000"
                            value={otp}
                            maxLength={6}
                            onChange={(e) =>
                                setOtp(
                                    e.target.value
                                        .replace(/\D/g, "")
                                        .slice(0, 6)
                                )
                            }
                        />

                        <div className="demo-otp-box">
                            <div className="demo-otp-label">
                                Demo OTP
                            </div>

                            <div className="demo-otp-code">
                                {demoOtp}
                            </div>

                            <p>
                                This OTP is displayed for project
                                demonstration purposes.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={verifyOTP}
                            disabled={loading}
                        >
                            {loading ? "Verifying..." : "Verify & Continue"}
                        </button>

                        <button
                            type="button"
                            className="resend-button"
                            onClick={resendOTP}
                            disabled={loading}
                        >
                            Generate New OTP
                        </button>

                        <button
                            type="button"
                            className="change-number"
                            onClick={() => {
                                setOtpSent(false);
                                setOtp("");
                                setDemoOtp("");
                                setMessage("");
                            }}
                        >
                            ← Change phone number
                        </button>

                    </div>
                )}

                {message && (
                    <p
                        className={`login-message ${message.includes("successful")
                                ? "success-message"
                                : ""
                            }`}
                    >
                        {message}
                    </p>
                )}

                <div className="login-footer">
                    <span>🔒</span>
                    Your information is kept secure.
                </div>

            </div>
        </div>
    );
}

export default Login;

