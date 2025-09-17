import React, { useState, useEffect } from "react";
import "../css/lesson5.css";

const Lesson5StateAndEffect: React.FC = () => {
    const [count, setCount] = useState<number>(0);
    const [isRunning, setIsRunning] = useState<boolean>(false);

    useEffect(() => {
        document.title = `Count: ${count}`;
    }, [count]);

    useEffect(() => {
        let interval: ReturnType<typeof setInterval> | null = null;

        if (isRunning) {
            interval = setInterval(() => {
                setCount((prevCount) => prevCount + 1);
            }, 1000);
        }

        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isRunning]);

    const handleIncrement = () => setCount(count + 1);
    const handleDecrement = () => setCount(Math.max(0, count - 1));
    const handleReset = () => {
        setCount(0);
        setIsRunning(false);
    };
    const toggleAutoIncrement = () => setIsRunning(!isRunning);

    return (
        <div className="lesson5-container">
            {/* Header Section */}
            <div className="lesson5-header">
                <h2 className="lesson5-title">🎛️ Lesson 5: State & useEffect</h2>
                <p className="lesson5-subtitle">
                    Explore React's state management with useState and side effects with useEffect.
                    Learn how to handle component lifecycle and external interactions.
                </p>
            </div>

            {/* Interactive Demo Section */}
            <div className="lesson5-demo-section">
                <h3 className="lesson5-demo-title">🔢 Interactive Counter Demo</h3>

                <div className="lesson5-counter-card">
                    <div className="lesson5-count-display">📊 {count}</div>
                    <div className="lesson5-count-label">Current Count</div>

                    <div className="lesson5-button-group">
                        <button
                            className="lesson5-counter-button increment"
                            onClick={handleIncrement}
                        >
                            ➕ Increment
                        </button>

                        <button
                            className="lesson5-counter-button decrement"
                            onClick={handleDecrement}
                            disabled={count === 0}
                        >
                            ➖ Decrement
                        </button>

                        <button className="lesson5-counter-button reset" onClick={handleReset}>
                            🔄 Reset
                        </button>
                    </div>

                    <div className="lesson5-button-group" style={{ marginTop: "16px" }}>
                        <button
                            className={`lesson5-counter-button ${
                                isRunning ? "reset" : "increment"
                            }`}
                            onClick={toggleAutoIncrement}
                        >
                            {isRunning ? "⏸️ Stop Auto" : "▶️ Start Auto"}
                        </button>
                    </div>
                </div>

                <div className="lesson5-effect-indicator">
                    <div className="lesson5-effect-text">
                        🔄 useEffect: Document title updates with count
                        {isRunning && <span> • Auto-incrementing every second</span>}
                    </div>
                </div>
            </div>

            {/* Concepts Section */}
            <div className="lesson5-concepts-section">
                <h4 className="lesson5-concepts-title">🧠 Key Concepts Explained</h4>

                <div className="lesson5-concepts-grid">
                    <div className="lesson5-concept-item">
                        <h4>🎯 useState Hook</h4>
                        <ul className="lesson5-concept-list">
                            <li>Manages component local state</li>
                            <li>Returns current state and setter function</li>
                            <li>Triggers re-render when state changes</li>
                            <li>Can hold any type of value</li>
                            <li>State updates are asynchronous</li>
                        </ul>
                    </div>

                    <div className="lesson5-concept-item">
                        <h4>⚡ useEffect Hook</h4>
                        <ul className="lesson5-concept-list">
                            <li>Handles side effects in functional components</li>
                            <li>Runs after every render by default</li>
                            <li>Dependency array controls when it runs</li>
                            <li>Cleanup function prevents memory leaks</li>
                            <li>Replaces lifecycle methods from class components</li>
                        </ul>
                    </div>
                </div>

                <div className="lesson5-code-example">
                    <span className="lesson5-code-comment">// useState example</span>
                    <br />
                    <span className="lesson5-code-keyword">const</span> [
                    <span className="lesson5-code-function">count</span>,{" "}
                    <span className="lesson5-code-function">setCount</span>] ={" "}
                    <span className="lesson5-code-function">useState</span>(
                    <span className="lesson5-code-string">0</span>);
                    <br />
                    <br />
                    <span className="lesson5-code-comment">// useEffect with dependency array</span>
                    <br />
                    <span className="lesson5-code-function">useEffect</span>(
                    <span className="lesson5-code-symbol">()</span> =&gt; &#123;
                    <br />
                    &nbsp;&nbsp;<span className="lesson5-code-string">document.title</span> ={" "}
                    <span className="lesson5-code-string">{"`Count: ${count}`"}</span>;<br />
                    &#125;, [<span className="lesson5-code-function">count</span>]);
                </div>
            </div>
        </div>
    );
};

export default Lesson5StateAndEffect;
