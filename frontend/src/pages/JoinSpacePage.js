import React, { useState } from 'react';
import apiClient from '../api/client';
import '../styles/JoinSpacePage.css';

function JoinSpacePage({ onNavigate }) {
  const [spaceId, setSpaceId] = useState('');
  const [userId, setUserId] = useState('');
  const [useCustomId, setUseCustomId] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [spaceVerified, setSpaceVerified] = useState(false);

  const handleVerifySpace = async () => {
    if (!spaceId.trim()) {
      setError('Please enter a space ID');
      return;
    }

    setLoading(true);
    setError('');
    try {
      await apiClient.get(`/space/verify/${spaceId}`);
      setSpaceVerified(true);
      if (!useCustomId) {
        // Generate random user ID
        const randomId = 'user-' + Math.random().toString(36).substring(2, 9);
        setUserId(randomId);
      }
    } catch (err) {
      setError('Space not found. Please check the space ID.');
      setSpaceVerified(false);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinSpace = async () => {
    if (!userId.trim()) {
      setError('Please enter or generate a user ID');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await apiClient.post(`/space/join/${spaceId}`, {
        userId: userId
      });
      
      // Navigate to chat
      onNavigate('chat', {
        spaceId: response.spaceId,
        userId: response.userId,
        isCreator: false
      });
    } catch (err) {
      setError('Failed to join space. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateRandomId = () => {
    const randomId = 'user-' + Math.random().toString(36).substring(2, 9);
    setUserId(randomId);
  };

  return (
    <div className="join-space-container">
      <button className="back-btn" onClick={() => onNavigate('landing')}>← Back</button>
      
      <div className="join-space-card">
        <h1>🚪 Join a Space</h1>
        
        <div className="join-form">
          {!spaceVerified ? (
            <>
              <div className="form-group">
                <label>Enter Space ID:</label>
                <input
                  type="text"
                  placeholder="e.g., ABC12DEF"
                  value={spaceId}
                  onChange={(e) => setSpaceId(e.target.value.toUpperCase())}
                  onKeyPress={(e) => e.key === 'Enter' && handleVerifySpace()}
                />
              </div>

              <button
                className="verify-btn"
                onClick={handleVerifySpace}
                disabled={loading}
              >
                {loading ? 'Verifying...' : 'Verify Space'}
              </button>

              {error && <div className="error-msg">{error}</div>}
            </>
          ) : (
            <>
              <div className="space-verified">
                <div className="success-icon">✅</div>
                <p>Space ID <strong>{spaceId}</strong> found!</p>
              </div>

              <div className="form-group">
                <label>Choose Your User ID:</label>
                <div className="user-id-options">
                  <label className="radio-option">
                    <input
                      type="radio"
                      checked={!useCustomId}
                      onChange={() => setUseCustomId(false)}
                    />
                    <span>Random ID</span>
                  </label>
                  <label className="radio-option">
                    <input
                      type="radio"
                      checked={useCustomId}
                      onChange={() => setUseCustomId(true)}
                    />
                    <span>Custom ID (for impersonation)</span>
                  </label>
                </div>
              </div>

              <div className="form-group">
                <label>Your User ID:</label>
                <div className="user-id-input-group">
                  <input
                    type="text"
                    placeholder={useCustomId ? 'Enter any name/ID' : userId}
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    disabled={!useCustomId}
                  />
                  {!useCustomId && (
                    <button
                      className="regenerate-btn"
                      onClick={handleGenerateRandomId}
                    >
                      🔄
                    </button>
                  )}
                </div>
              </div>

              <div className="info-box">
                <p>
                  💡 <strong>Tip:</strong> You can use the same ID as another user
                  to impersonate them in this space. Everyone will see you as that user.
                </p>
              </div>

              <button
                className="join-btn-large"
                onClick={handleJoinSpace}
                disabled={loading}
              >
                {loading ? 'Joining...' : 'Join Space'}
              </button>

              <button
                className="back-to-verify-btn"
                onClick={() => setSpaceVerified(false)}
              >
                Use Different Space ID
              </button>

              {error && <div className="error-msg">{error}</div>}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default JoinSpacePage;
