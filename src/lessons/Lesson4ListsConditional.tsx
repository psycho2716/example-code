import React, { useState } from "react";
import "../css/lesson4.css";

type Todo = {
    id: number;
    text: string;
    done: boolean;
};

const TodoItem: React.FC<{
    todo: Todo;
    onToggle: (id: number) => void;
    onRemove: (id: number) => void;
}> = ({ todo, onToggle, onRemove }) => {
    return (
        <li className={`lesson4-todo-item ${todo.done ? "completed" : ""}`}>
            <input
                className="lesson4-todo-checkbox"
                type="checkbox"
                checked={todo.done}
                onChange={() => onToggle(todo.id)}
                aria-label={`Toggle ${todo.text}`}
            />
            <span className={`lesson4-todo-text ${todo.done ? "completed" : ""}`}>{todo.text}</span>
            <button className="lesson4-delete-button" onClick={() => onRemove(todo.id)}>
                Delete
            </button>
        </li>
    );
};

export default function Lesson4ListsConditional() {
    const [todos, setTodos] = useState<Todo[]>([
        { id: 1, text: "Learn React (components & props)", done: true },
        { id: 2, text: "Practice state & hooks", done: false }
    ]);
    const [newText, setNewText] = useState("");

    const addTodo = (e?: React.FormEvent) => {
        e?.preventDefault();
        const trimmed = newText.trim();
        if (!trimmed) return;
        setTodos((prev) => [...prev, { id: Date.now(), text: trimmed, done: false }]);
        setNewText("");
    };

    const toggleTodo = (id: number) => {
        setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
    };

    const removeTodo = (id: number) => {
        setTodos((prev) => prev.filter((t) => t.id !== id));
    };

    const completedCount = todos.filter((t) => t.done).length;
    const pendingCount = todos.length - completedCount;

    return (
        <div className="lesson4-container">
            {/* Header Section */}
            <div className="lesson4-header">
                <h2 className="lesson4-title">📋 Lesson 4: Lists & Conditional Rendering</h2>
                <p className="lesson4-subtitle">
                    Master rendering dynamic lists with{" "}
                    <span className="lesson4-code-highlight">map()</span> and conditional rendering
                    patterns. Learn the importance of keys for performance optimization.
                </p>
            </div>

            {/* Interactive Demo Section */}
            <div className="lesson4-demo-section">
                <h3 className="lesson4-demo-title">✅ Interactive Todo List Demo</h3>

                {/* Add Todo Form */}
                <form className="lesson4-add-form" onSubmit={addTodo}>
                    <input
                        className="lesson4-input"
                        value={newText}
                        onChange={(e) => setNewText(e.target.value)}
                        placeholder="Add a new todo item..."
                    />
                    <button className="lesson4-add-button" type="submit">
                        Add Todo
                    </button>
                </form>

                {/* Todo List */}
                {todos.length > 0 ? (
                    <ul className="lesson4-todos-list">
                        {todos.map((todo) => (
                            // **key is required** for stable list rendering and performance
                            <TodoItem
                                key={todo.id}
                                todo={todo}
                                onToggle={toggleTodo}
                                onRemove={removeTodo}
                            />
                        ))}
                    </ul>
                ) : (
                    <div className="lesson4-empty-state">
                        📝 No todos yet — add your first one above!
                    </div>
                )}

                {/* Statistics */}
                <div className="lesson4-stats-section">
                    <div className="lesson4-stats-title">Task Statistics</div>
                    <div className="lesson4-stats-text">
                        {todos.length === 0
                            ? "No todos — add one to get started!"
                            : `${todos.length} total • ${completedCount} completed • ${pendingCount} pending`}
                    </div>
                </div>
            </div>

            {/* Key Concepts Section */}
            <div className="lesson4-concepts-section">
                <h4 className="lesson4-concepts-title">🔑 Essential Concepts</h4>

                <div className="lesson4-concepts-grid">
                    <div className="lesson4-concept-item">
                        <span className="lesson4-concept-icon">🗂️</span>
                        <div className="lesson4-concept-content">
                            <h5>Array Mapping</h5>
                            <p>
                                Use <span className="lesson4-code-highlight">map()</span> to
                                transform arrays into JSX elements for dynamic list rendering
                            </p>
                        </div>
                    </div>

                    <div className="lesson4-concept-item">
                        <span className="lesson4-concept-icon">🔑</span>
                        <div className="lesson4-concept-content">
                            <h5>Unique Keys</h5>
                            <p>
                                Always provide unique{" "}
                                <span className="lesson4-code-highlight">key</span> props for list
                                items to optimize React's reconciliation
                            </p>
                        </div>
                    </div>

                    <div className="lesson4-concept-item">
                        <span className="lesson4-concept-icon">❓</span>
                        <div className="lesson4-concept-content">
                            <h5>Conditional Rendering</h5>
                            <p>
                                Use ternary operators and logical AND to conditionally show/hide
                                components based on state
                            </p>
                        </div>
                    </div>

                    <div className="lesson4-concept-item">
                        <span className="lesson4-concept-icon">⚡</span>
                        <div className="lesson4-concept-content">
                            <h5>Performance</h5>
                            <p>
                                Proper keys prevent unnecessary re-renders and maintain component
                                state during list updates
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
