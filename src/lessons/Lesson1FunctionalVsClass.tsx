import { Component } from "react";
import "../css/lesson1.css";

// Functional components are defined as a function that returns a JSX element
// The props are passed to the component as an argument to the function
// The props are then accessed using the name of the prop in the function
function GreetingFunctional({ name }: { name: string }) {
    return <h2 className="lesson1-greeting">Hello from Functional Component, {name}!</h2>;
}

// Class components are defined as a class that extends the Component class from React
// and has a render method that returns a JSX element
// The props are passed to the component as an argument to the constructor
// The props are then accessed using "this.props" in the render method
class GreetingClass extends Component<{ name: string }> {
    render() {
        return <h2 className="lesson1-greeting">Hello from Class Component, {this.props.name}!</h2>;
    }
}

export default function Lesson1FunctionalVsClass() {
    return (
        <div className="lesson1-container">
            {/* Header Section */}
            <div className="lesson1-header">
                <h2 className="lesson1-title">⚛️ Lesson 1: Functional vs Class Components</h2>
                <p className="lesson1-subtitle">
                    Discover the two ways to define React components and understand their
                    differences. Modern React favors functional components with hooks for their
                    simplicity and power.
                </p>
            </div>

            {/* Interactive Demo Section */}
            <div className="lesson1-demo-section">
                <h3 className="lesson1-demo-title">🧪 Component Comparison Demo</h3>

                <div className="lesson1-component-grid">
                    <div className="lesson1-component-card functional">
                        <div className="lesson1-component-label functional">
                            🔧 Functional Component
                        </div>
                        <GreetingFunctional name="Alice" />
                    </div>

                    <div className="lesson1-component-card class">
                        <div className="lesson1-component-label class">🏗️ Class Component</div>
                        <GreetingClass name="Bob" />
                    </div>
                </div>
            </div>

            {/* Comparison Section */}
            <div className="lesson1-comparison-section">
                <h4 className="lesson1-comparison-title">📊 Key Differences & Characteristics</h4>

                <div className="lesson1-comparison-grid">
                    <div className="lesson1-comparison-item functional">
                        <h4>🔧 Functional Components</h4>
                        <ul className="lesson1-comparison-list">
                            <li>Simple function syntax</li>
                            <li>Use React hooks for state & effects</li>
                            <li>Less boilerplate code</li>
                            <li>Better performance optimization</li>
                            <li>Preferred in modern React</li>
                            <li>Easier to test and understand</li>
                        </ul>
                    </div>

                    <div className="lesson1-comparison-item class">
                        <h4>🏗️ Class Components</h4>
                        <ul className="lesson1-comparison-list">
                            <li>ES6 class syntax</li>
                            <li>Built-in lifecycle methods</li>
                            <li>More verbose structure</li>
                            <li>Legacy approach (still supported)</li>
                            <li>Required for error boundaries</li>
                            <li>Familiar to OOP developers</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
