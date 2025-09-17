import React from "react";
import "../css/lesson2.css";

interface ProfileProps {
    name: string;
    age: number;
}

const Profile: React.FC<ProfileProps> = ({ name, age }) => {
    return (
        <div className="lesson2-profile-card">
            <h3 className="lesson2-profile-name">{name}</h3>
            <p className="lesson2-profile-age">Age: {age}</p>
        </div>
    );
};

const Lesson2Props: React.FC = () => {
    return (
        <div className="lesson2-container">
            {/* Header Section */}
            <div className="lesson2-header">
                <h2 className="lesson2-title">🎯 Lesson 2: Props with TypeScript</h2>
                <p className="lesson2-subtitle">
                    Learn how to pass data between components using props and leverage TypeScript
                    for type safety. Props make components reusable and predictable.
                </p>
            </div>

            {/* Interactive Demo Section */}
            <div className="lesson2-demo-section">
                <h3 className="lesson2-demo-title">👤 Profile Component Demo</h3>

                <Profile name="Charlie" age={22} />

                <div className="lesson2-code-example">
                    <span className="lesson2-code-comment">
                        // Try changing age="twenty" → TypeScript error
                    </span>
                    <br />
                    &lt;Profile name="Charlie" age={22} /&gt;
                </div>
            </div>

            {/* TypeScript Benefits Section */}
            <div className="lesson2-typescript-section">
                <h4 className="lesson2-typescript-title">🛡️ TypeScript Benefits for Props</h4>

                <div className="lesson2-benefits-grid">
                    <div className="lesson2-benefit-item">
                        <span className="lesson2-benefit-icon">🔒</span>
                        <div className="lesson2-benefit-content">
                            <h5>Type Safety</h5>
                            <p>Catch prop type errors at compile time, not runtime</p>
                        </div>
                    </div>

                    <div className="lesson2-benefit-item">
                        <span className="lesson2-benefit-icon">📖</span>
                        <div className="lesson2-benefit-content">
                            <h5>Self-Documenting</h5>
                            <p>Interface definitions serve as clear documentation</p>
                        </div>
                    </div>

                    <div className="lesson2-benefit-item">
                        <span className="lesson2-benefit-icon">⚡</span>
                        <div className="lesson2-benefit-content">
                            <h5>IntelliSense</h5>
                            <p>Get autocomplete and prop suggestions in your IDE</p>
                        </div>
                    </div>

                    <div className="lesson2-benefit-item">
                        <span className="lesson2-benefit-icon">🐛</span>
                        <div className="lesson2-benefit-content">
                            <h5>Error Prevention</h5>
                            <p>Prevent common bugs like missing or wrong prop types</p>
                        </div>
                    </div>

                    <div className="lesson2-benefit-item">
                        <span className="lesson2-benefit-icon">🔄</span>
                        <div className="lesson2-benefit-content">
                            <h5>Refactoring Safety</h5>
                            <p>Safely rename props across your entire codebase</p>
                        </div>
                    </div>

                    <div className="lesson2-benefit-item">
                        <span className="lesson2-benefit-icon">👥</span>
                        <div className="lesson2-benefit-content">
                            <h5>Team Collaboration</h5>
                            <p>Clear contracts between components for better teamwork</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Lesson2Props;
