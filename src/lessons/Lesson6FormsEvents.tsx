import React, { useRef, useState } from "react";
import "../css/lesson6.css";

export default function Lesson6FormsEvents() {
    const [name, setName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const ageRef = useRef<HTMLInputElement | null>(null);
    const [submitted, setSubmitted] = useState<{
        name: string;
        email: string;
        age?: string;
    } | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

    const validateEmail = (value: string) => {
        // simple validation for demo purposes
        return /\S+@\S+\.\S+/.test(value);
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        setIsSubmitting(true);

        if (!name.trim()) {
            setError("Name is required.");
            setIsSubmitting(false);
            return;
        }
        if (!validateEmail(email)) {
            setError("Please enter a valid email.");
            setIsSubmitting(false);
            return;
        }

        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const age = ageRef.current?.value;
        setSubmitted({ name: name.trim(), email: email.trim(), age });
        setIsSubmitting(false);
    };

    const handleReset = () => {
        setName("");
        setEmail("");
        if (ageRef.current) ageRef.current.value = "";
        setSubmitted(null);
        setError(null);
    };

    return (
        <div className="lesson6-container">
            {/* Header Section */}
            <div className="lesson6-header">
                <h2 className="lesson6-title">📝 Lesson 6: Forms & Events</h2>
                <p className="lesson6-subtitle">
                    Master form handling with controlled and uncontrolled components. Learn event
                    handling, validation, and form submission patterns in React.
                </p>
            </div>

            {/* Interactive Demo Section */}
            <div className="lesson6-demo-section">
                <h3 className="lesson6-demo-title">📋 Interactive Form Demo</h3>

                <div className="lesson6-form-container">
                    <form className="lesson6-form" onSubmit={handleSubmit}>
                        <div className="lesson6-form-group">
                            <label className="lesson6-label">
                                👤 Name
                                <span className="lesson6-label-badge">Controlled</span>
                            </label>
                            <input
                                className={`lesson6-input ${error && !name.trim() ? "error" : ""}`}
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your full name"
                            />
                        </div>

                        <div className="lesson6-form-group">
                            <label className="lesson6-label">
                                📧 Email
                                <span className="lesson6-label-badge">Controlled</span>
                            </label>
                            <input
                                className={`lesson6-input ${
                                    error && !validateEmail(email) ? "error" : ""
                                }`}
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email address"
                            />
                        </div>

                        <div className="lesson6-form-group">
                            <label className="lesson6-label">
                                🎂 Age
                                <span
                                    className="lesson6-label-badge"
                                    style={{ backgroundColor: "#f59e0b" }}
                                >
                                    Uncontrolled
                                </span>
                            </label>
                            <input
                                className="lesson6-input"
                                ref={ageRef}
                                type="number"
                                defaultValue=""
                                placeholder="Enter your age (optional)"
                                min="1"
                                max="120"
                            />
                        </div>

                        <div className="lesson6-button-group">
                            <button
                                className="lesson6-button primary"
                                type="submit"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? "⏳ Submitting..." : "🚀 Submit Form"}
                            </button>
                            <button
                                className="lesson6-button secondary"
                                type="button"
                                onClick={handleReset}
                                disabled={isSubmitting}
                            >
                                🔄 Reset Form
                            </button>
                        </div>

                        {error && <div className="lesson6-error-message">⚠️ {error}</div>}
                    </form>
                </div>

                {submitted && (
                    <div className="lesson6-success-card">
                        <h4 className="lesson6-success-title">✅ Form Submitted Successfully!</h4>
                        <div className="lesson6-success-data">
                            <div className="lesson6-data-item">
                                <span className="lesson6-data-label">Name:</span>
                                <span className="lesson6-data-value">{submitted.name}</span>
                            </div>
                            <div className="lesson6-data-item">
                                <span className="lesson6-data-label">Email:</span>
                                <span className="lesson6-data-value">{submitted.email}</span>
                            </div>
                            <div className="lesson6-data-item">
                                <span className="lesson6-data-label">Age:</span>
                                <span className="lesson6-data-value">
                                    {submitted.age || "Not provided"}
                                </span>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Tips Section */}
            <div className="lesson6-tips-section">
                <h4 className="lesson6-tips-title">💡 Form Handling Best Practices</h4>

                <div className="lesson6-tips-grid">
                    <div className="lesson6-tip-item">
                        <span className="lesson6-tip-icon">🎮</span>
                        <div className="lesson6-tip-content">
                            <h5>Controlled Components</h5>
                            <p>
                                Use <span className="lesson6-code-highlight">useState</span> for
                                inputs that need validation or real-time updates
                            </p>
                        </div>
                    </div>

                    <div className="lesson6-tip-item">
                        <span className="lesson6-tip-icon">📎</span>
                        <div className="lesson6-tip-content">
                            <h5>Uncontrolled Components</h5>
                            <p>
                                Use <span className="lesson6-code-highlight">useRef</span> for
                                simple inputs like file uploads or optional fields
                            </p>
                        </div>
                    </div>

                    <div className="lesson6-tip-item">
                        <span className="lesson6-tip-icon">🛡️</span>
                        <div className="lesson6-tip-content">
                            <h5>Form Validation</h5>
                            <p>
                                Always validate on both client and server side for security and UX
                            </p>
                        </div>
                    </div>

                    <div className="lesson6-tip-item">
                        <span className="lesson6-tip-icon">⚡</span>
                        <div className="lesson6-tip-content">
                            <h5>Event Prevention</h5>
                            <p>
                                Use <span className="lesson6-code-highlight">preventDefault()</span>{" "}
                                to stop default form submission behavior
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
