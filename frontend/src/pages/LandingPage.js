import React from 'react';
import '../styles/LandingPage.css';

function LandingPage({ onNavigate }) {
  return (
    <div className="landing-container">
      <header className="landing-header">
        <h1>🎭 Chat Stream</h1>
        <p>Anonymous & Pseudonymous Chat Spaces</p>
      </header>

      <main className="landing-main">
        <div className="options-grid">
          <button
            className="option-btn create-btn"
            onClick={() => onNavigate('create')}
          >
            <span className="option-icon">✨</span>
            <h2>Create a Space</h2>
            <p>Start a new anonymous chat room with a unique space ID</p>
          </button>

          <button
            className="option-btn join-btn"
            onClick={() => onNavigate('join')}
          >
            <span className="option-icon">🚪</span>
            <h2>Join a Space</h2>
            <p>Enter an existing space using its ID and pick your name</p>
          </button>

          <button
            className="option-btn watch-btn"
            onClick={() => onNavigate('watch')}
          >
            <span className="option-icon">👁️</span>
            <h2>Watch a Space</h2>
            <p>View chat history with real-time timeline updates</p>
          </button>
        </div>

        <section className="info-section">
          <h3>About Chat Stream</h3>
          <ul>
            <li>
              <strong>Create:</strong> Generate a unique space ID and become the first user
            </li>
            <li>
              <strong>Join:</strong> Use any space ID and pick any name (even existing ones for impersonation)
            </li>
            <li>
              <strong>Chat:</strong> Send messages in real-time with other users in the space
            </li>
            <li>
              <strong>Watch:</strong> View complete chat history with interactive timeline
            </li>
            <li>
              <strong>Persist:</strong> All messages are recorded and persist indefinitely
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}

export default LandingPage;
