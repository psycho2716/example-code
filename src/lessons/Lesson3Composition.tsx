import React from "react";
import "../css/lesson3.css";

interface Author {
    name: string;
    avatarUrl?: string;
}

const Avatar: React.FC<{ url?: string; alt?: string }> = ({ url, alt }) => {
    return (
        <img
            className="lesson3-avatar"
            src={url ?? "https://i.pravatar.cc/50"}
            alt={alt ?? "avatar"}
        />
    );
};

const UserInfo: React.FC<{ author: Author }> = ({ author }) => {
    return (
        <div className="lesson3-user-info">
            <Avatar url={author.avatarUrl} alt={author.name} />
            <div className="lesson3-user-details">
                <div className="lesson3-user-name">{author.name}</div>
                <div className="lesson3-user-role">Member</div>
            </div>
        </div>
    );
};

const Comment: React.FC<{ author: Author; text: string }> = ({ author, text }) => {
    return (
        <div className="lesson3-comment-card">
            <UserInfo author={author} />
            <p className="lesson3-comment-text">{text}</p>
        </div>
    );
};

const sampleComments = [
    {
        id: 1,
        author: { name: "Dana", avatarUrl: "https://i.pravatar.cc/50?img=5" },
        text: "React composition keeps components small and reusable."
    },
    {
        id: 2,
        author: { name: "Evan", avatarUrl: "https://i.pravatar.cc/50?img=8" },
        text: "I like composing UI from tiny building blocks!"
    }
];

export default function Lesson3Composition() {
    return (
        <div className="lesson3-container">
            {/* Header Section */}
            <div className="lesson3-header">
                <h2 className="lesson3-title">🧩 Lesson 3: Component Composition</h2>
                <p className="lesson3-subtitle">
                    Build complex UI by composing small, reusable components. Learn how to break
                    down interfaces into manageable pieces that work together seamlessly.
                </p>
            </div>

            {/* Interactive Demo Section */}
            <div className="lesson3-demo-section">
                <h3 className="lesson3-demo-title">💬 Comment System Demo</h3>

                <div className="lesson3-comments-container">
                    {sampleComments.map((c) => (
                        <Comment key={c.id} author={c.author} text={c.text} />
                    ))}
                </div>

                {/* Architecture Diagram */}
                <div className="lesson3-architecture-diagram">
                    <div className="lesson3-diagram-title">Component Architecture</div>
                    <div className="lesson3-component-tree">
                        <div className="lesson3-component-box parent">Comment</div>
                        <div className="lesson3-tree-connector"></div>
                        <div className="lesson3-component-box child">UserInfo</div>
                        <div className="lesson3-tree-connector"></div>
                        <div className="lesson3-component-box child">Avatar</div>
                    </div>
                </div>
            </div>

            {/* Benefits Section */}
            <div className="lesson3-benefits-section">
                <h4 className="lesson3-benefits-title">✨ Why Choose Composition?</h4>

                <ul className="lesson3-benefits-list">
                    <li className="lesson3-benefit-item">
                        <div className="lesson3-benefit-icon">♻️</div>
                        <p className="lesson3-benefit-text">
                            Promotes component reuse across different contexts
                        </p>
                    </li>

                    <li className="lesson3-benefit-item">
                        <div className="lesson3-benefit-icon">🧪</div>
                        <p className="lesson3-benefit-text">
                            Makes testing smaller pieces easier and more focused
                        </p>
                    </li>

                    <li className="lesson3-benefit-item">
                        <div className="lesson3-benefit-icon">🔍</div>
                        <p className="lesson3-benefit-text">
                            Keeps UI predictable and components decoupled
                        </p>
                    </li>

                    <li className="lesson3-benefit-item">
                        <div className="lesson3-benefit-icon">⚡</div>
                        <p className="lesson3-benefit-text">
                            Enables better performance optimization strategies
                        </p>
                    </li>

                    <li className="lesson3-benefit-item">
                        <div className="lesson3-benefit-icon">👥</div>
                        <p className="lesson3-benefit-text">
                            Improves team collaboration with clear boundaries
                        </p>
                    </li>

                    <li className="lesson3-benefit-item">
                        <div className="lesson3-benefit-icon">🛠️</div>
                        <p className="lesson3-benefit-text">
                            Simplifies maintenance and feature development
                        </p>
                    </li>
                </ul>
            </div>
        </div>
    );
}
