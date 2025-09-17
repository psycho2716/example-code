import React from "react";
import "../css/lesson7.css";

type ErrorBoundaryState = {
    hasError: boolean;
    error?: Error | null;
};

class ErrorBoundary extends React.Component<{ children?: React.ReactNode }, ErrorBoundaryState> {
    constructor(props: { children?: React.ReactNode }) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        // Update state so the next render shows the fallback UI.
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, info: React.ErrorInfo) {
        // You could log the error to an external service here
        // For demo, just print to console
        console.error("ErrorBoundary caught:", error, info);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="lesson7-error-boundary">
                    <div className="lesson7-error-header">
                        <div className="lesson7-error-icon">!</div>
                        <h3 className="lesson7-error-title">Component Error Caught</h3>
                    </div>
                    <details className="lesson7-error-details">
                        <summary className="lesson7-error-summary">View Error Details</summary>
                        {this.state.error?.message}
                    </details>
                </div>
            );
        }

        return this.props.children ?? null;
    }
}

function BuggyComponent({ explode }: { explode: boolean }) {
    if (explode) {
        // throwing inside render to simulate a runtime error in a child component
        throw new Error("BuggyComponent crashed intentionally");
    }
    return (
        <div className="lesson7-buggy-component">
            <div className="lesson7-success-icon">✓</div>
            <span className="lesson7-success-text">Everything is fine in BuggyComponent.</span>
        </div>
    );
}

export default function Lesson7Debugging() {
    const [explode, setExplode] = React.useState(false);
    const [boundaryKey, setBoundaryKey] = React.useState(0);
    const [resetCount, setResetCount] = React.useState(0);

    const handleTriggerError = () => {
        setExplode(true);
    };

    const handleReset = () => {
        // Reset the error boundary by changing its key, which forces a remount
        setBoundaryKey((k) => k + 1);
        setExplode(false);
        setResetCount((c) => c + 1);
    };

    return (
        <div className="lesson7-container">
            {/* Header Section */}
            <div className="lesson7-header">
                <h2 className="lesson7-title">🐛 Lesson 7 — Debugging & Error Boundaries</h2>
                <p className="lesson7-subtitle">
                    Error boundaries catch render-time errors in their child tree and show a
                    fallback UI instead of crashing the whole app. Try triggering an error to see it
                    in action!
                </p>
            </div>

            {/* Interactive Demo Section */}
            <div className="lesson7-demo-section">
                <h3 className="lesson7-demo-title">🧪 Interactive Error Boundary Demo</h3>

                {/* Control Buttons */}
                <div className="lesson7-button-group">
                    <button
                        className="lesson7-trigger-button"
                        onClick={handleTriggerError}
                        disabled={explode}
                    >
                        💥 {explode ? "Error Triggered!" : "Trigger Error"}
                    </button>

                    <button className="lesson7-reset-button" onClick={handleReset}>
                        🔄 Reset Boundary {resetCount > 0 && `(${resetCount})`}
                    </button>
                </div>

                {/* Error Boundary Container */}
                <ErrorBoundary key={boundaryKey}>
                    <div className="lesson7-boundary-container">
                        <div className="lesson7-boundary-label">Protected Component Area</div>
                        <BuggyComponent explode={explode} />
                    </div>
                </ErrorBoundary>
            </div>

            {/* Tips Section */}
            <div className="lesson7-tips-section">
                <h4 className="lesson7-tips-title">💡 Essential Debugging Tips</h4>
                <div className="lesson7-tips-grid">
                    {[
                        {
                            icon: "🖥️",
                            title: "Console Logging",
                            description:
                                "Use console.log to inspect state & props (for development only)"
                        },
                        {
                            icon: "🔍",
                            title: "React DevTools",
                            description:
                                "Install React DevTools to inspect component trees, props and hooks"
                        },
                        {
                            icon: "🌐",
                            title: "Network Debugging",
                            description:
                                "Network tab is essential for API debugging and seeing request payloads"
                        }
                    ].map((tip, index) => (
                        <div key={index} className="lesson7-tip-item">
                            <span className="lesson7-tip-icon">{tip.icon}</span>
                            <div className="lesson7-tip-content">
                                <h5>{tip.title}</h5>
                                <p>{tip.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
