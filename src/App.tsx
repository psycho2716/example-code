import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import "./css/app.css";

// Back to Home component for lessons
const BackToHome: React.FC = () => (
    <div
        style={{
            position: "fixed",
            top: "24px",
            left: "24px",
            zIndex: 1000
        }}
    >
        <Link
            to="/"
            style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px 16px",
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                border: "2px solid #e5e7eb",
                borderRadius: "12px",
                textDecoration: "none",
                color: "#374151",
                fontWeight: "600",
                fontSize: "14px",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                backdropFilter: "blur(8px)",
                transition: "all 0.2s ease"
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(102, 126, 234, 0.1)";
                e.currentTarget.style.borderColor = "#667eea";
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow = "0 6px 16px rgba(102, 126, 234, 0.2)";
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.95)";
                e.currentTarget.style.borderColor = "#e5e7eb";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.1)";
            }}
        >
            ← Back to Lessons
        </Link>
    </div>
);
import Lesson1FunctionalVsClass from "./lessons/Lesson1FunctionalVsClass";
import Lesson2Props from "./lessons/Lesson2Props";
import Lesson3Composition from "./lessons/Lesson3Composition";
import Lesson4ListsConditional from "./lessons/Lesson4ListsConditional";
import Lesson5StateAndEffect from "./lessons/Lesson5StateAndEffect";
import Lesson6FormsEvents from "./lessons/Lesson6FormsEvents";
import Lesson7Debugging from "./lessons/Lesson7Debugging";

const HomePage: React.FC = () => {
    const lessons = [
        {
            id: "lesson1",
            path: "/lesson1",
            icon: "1",
            title: "Functional vs Class Components",
            description:
                "Learn the difference between functional and class components, and understand why modern React favors functional components with hooks.",
            topics: ["Functions", "Classes", "Props", "Modern React"]
        },
        {
            id: "lesson2",
            path: "/lesson2",
            icon: "2",
            title: "Props with TypeScript",
            description:
                "Master component communication through props and leverage TypeScript for better type safety and developer experience.",
            topics: ["Props", "TypeScript", "Interfaces", "Type Safety"]
        },
        {
            id: "lesson3",
            path: "/lesson3",
            icon: "3",
            title: "Component Composition",
            description:
                "Build complex UIs by composing small, reusable components. Learn best practices for component architecture.",
            topics: ["Composition", "Reusability", "Architecture", "Patterns"]
        },
        {
            id: "lesson4",
            path: "/lesson4",
            icon: "4",
            title: "Lists & Conditional Rendering",
            description:
                "Render dynamic lists with map() and implement conditional rendering patterns. Understand the importance of keys.",
            topics: ["Lists", "Keys", "Conditionals", "Dynamic Rendering"]
        },
        {
            id: "lesson5",
            path: "/lesson5",
            icon: "5",
            title: "State & useEffect",
            description:
                "Manage component state with useState and handle side effects with useEffect. Master React hooks fundamentals.",
            topics: ["useState", "useEffect", "State", "Side Effects"]
        },
        {
            id: "lesson6",
            path: "/lesson6",
            icon: "6",
            title: "Forms & Events",
            description:
                "Handle form inputs, validation, and events. Learn controlled vs uncontrolled components and form best practices.",
            topics: ["Forms", "Events", "Validation", "User Input"]
        },
        {
            id: "lesson7",
            path: "/lesson7",
            icon: "7",
            title: "Debugging & Error Boundaries",
            description:
                "Debug React applications effectively and implement error boundaries to handle runtime errors gracefully.",
            topics: ["Debugging", "Error Boundaries", "DevTools", "Error Handling"]
        }
    ];

    return (
        <div className="app-container">
            {/* Hero Section */}
            <section className="app-hero-section">
                <div className="app-hero-content">
                    <h1 className="app-hero-title">React Lessons Demo</h1>
                    <p className="app-hero-subtitle">
                        Master React fundamentals through interactive lessons and hands-on examples.
                        From components to hooks, build your React skills step by step.
                    </p>
                    <div className="app-hero-features">
                        <div className="app-feature-badge">⚛️ Modern React</div>
                        <div className="app-feature-badge">🔧 TypeScript</div>
                        <div className="app-feature-badge">🎯 Interactive</div>
                        <div className="app-feature-badge">📚 Comprehensive</div>
                    </div>
                </div>
            </section>

            {/* Lessons Section */}
            <section className="app-lessons-section">
                <h2 className="app-section-title">🎓 Interactive Lessons</h2>
                <div className="app-lessons-grid">
                    {lessons.map((lesson) => (
                        <Link
                            key={lesson.id}
                            to={lesson.path}
                            className={`app-lesson-card ${lesson.id}`}
                        >
                            <div className="app-lesson-header">
                                <div className="app-lesson-icon">{lesson.icon}</div>
                                <h3 className="app-lesson-title">{lesson.title}</h3>
                            </div>
                            <p className="app-lesson-description">{lesson.description}</p>
                            <div className="app-lesson-topics">
                                {lesson.topics.map((topic, index) => (
                                    <span key={index} className="app-topic-tag">
                                        {topic}
                                    </span>
                                ))}
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Stats Section */}
            <section className="app-stats-section">
                <h2 className="app-stats-title">📊 Learning Journey</h2>
                <div className="app-stats-grid">
                    <div className="app-stat-item">
                        <div className="app-stat-number">7</div>
                        <div className="app-stat-label">Interactive Lessons</div>
                    </div>
                    <div className="app-stat-item">
                        <div className="app-stat-number">25+</div>
                        <div className="app-stat-label">Code Examples</div>
                    </div>
                    <div className="app-stat-item">
                        <div className="app-stat-number">100%</div>
                        <div className="app-stat-label">Hands-on Practice</div>
                    </div>
                    <div className="app-stat-item">
                        <div className="app-stat-number">∞</div>
                        <div className="app-stat-label">Learning Potential</div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="app-footer">
                <p className="app-footer-text">
                    Built with React, TypeScript, and modern web technologies
                </p>
                <div className="app-footer-links">
                    <a href="#" className="app-footer-link">
                        Documentation
                    </a>
                    <a href="#" className="app-footer-link">
                        GitHub
                    </a>
                    <a href="#" className="app-footer-link">
                        Community
                    </a>
                </div>
            </footer>
        </div>
    );
};

const App: React.FC = () => {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route
                path="/lesson1"
                element={
                    <>
                        <BackToHome />
                        <Lesson1FunctionalVsClass />
                    </>
                }
            />
            <Route
                path="/lesson2"
                element={
                    <>
                        <BackToHome />
                        <Lesson2Props />
                    </>
                }
            />
            <Route
                path="/lesson3"
                element={
                    <>
                        <BackToHome />
                        <Lesson3Composition />
                    </>
                }
            />
            <Route
                path="/lesson4"
                element={
                    <>
                        <BackToHome />
                        <Lesson4ListsConditional />
                    </>
                }
            />
            <Route
                path="/lesson5"
                element={
                    <>
                        <BackToHome />
                        <Lesson5StateAndEffect />
                    </>
                }
            />
            <Route
                path="/lesson6"
                element={
                    <>
                        <BackToHome />
                        <Lesson6FormsEvents />
                    </>
                }
            />
            <Route
                path="/lesson7"
                element={
                    <>
                        <BackToHome />
                        <Lesson7Debugging />
                    </>
                }
            />
        </Routes>
    );
};

export default App;
