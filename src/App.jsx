import React from 'react';
import Counter from './components/Counter';
import './App.css';

export default function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">React Counter</h1>
        <p className="app-subtitle">
          Built with React Functional Components &amp; <code>useState</code> Hook
        </p>
      </header>

      <main>
        <Counter />
      </main>

      <footer className="app-footer">
        <p>
          Interactive React State Management &bull; Instant Feedback
        </p>
      </footer>
    </div>
  );
}
