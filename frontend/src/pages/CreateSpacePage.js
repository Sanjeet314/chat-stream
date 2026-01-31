import React, { useState } from 'react';
import apiClient from '../api/client';
import '../styles/CreateSpacePage.css';

function CreateSpacePage({ onNavigate }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [spaceData, setSpaceData] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleCreateSpace = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await apiClient.post('/space/create');
      setSpaceData(response);
    } catch (err) {
      setError('Failed to create space. Please try again.');
      console.error('Create space error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopySpaceId = () => {
    if (spaceData) {
      navigator.clipboard.writeText(spaceData.spaceId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleEnterChat = () => {
    onNavigate('chat', {
      spaceId: spaceData.spaceId,
      userId: spaceData.creatorUserId,
      isCreator: true
    });
  };

  return (
    <div className="create-space-container">
      <button className="back-btn" onClick={() => onNavigate('landing')}>← Back</button>
      
      <div className="create-space-card">
        <h1>✨ Create a New Space</h1>
        
        {!spaceData ? (
          <div className="create-form">
            <p className="info-text">
              Create a unique space where you can invite others to chat anonymously.
            </p>
            <button
              className="create-btn-large"
              onClick={handleCreateSpace}
              disabled={loading}
            >
              {loading ? 'Creating...' : 'Create Space'}
            </button>
            {error && <div className="error-msg">{error}</div>}
          </div>
        ) : (
          <div className="space-created">
            <div className="success-icon">✅</div>
            <h2>Space Created Successfully!</h2>
            
            <div className="space-details">
              <div className="detail-item">
                <label>Your Space ID:</label>
                <div className="id-display">
                  <input type="text" value={spaceData.spaceId} readOnly />
                  <button
                    className="copy-btn"
                    onClick={handleCopySpaceId}
                  >
                    {copied ? '✓ Copied!' : 'Copy'}
                  </button>
                </div>
              </div>

              <div className="detail-item">
                <label>Your User ID:</label>
                <input type="text" value={spaceData.creatorUserId} readOnly />
              </div>

              <div className="detail-item">
                <label>Created At:</label>
                <input type="text" value={new Date(spaceData.createdAt).toLocaleString()} readOnly />
              </div>
            </div>

            <div className="instructions">
              <h3>📋 What's Next?</h3>
              <ol>
                <li>Share the Space ID with others so they can join</li>
                <li>Click "Enter Chat" to start chatting</li>
                <li>Others can join using "Join a Space" option</li>
              </ol>
            </div>

            <div className="action-buttons">
              <button className="enter-chat-btn" onClick={handleEnterChat}>
                Enter Chat 💬
              </button>
              <button className="create-another-btn" onClick={() => setSpaceData(null)}>
                Create Another Space
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CreateSpacePage;
