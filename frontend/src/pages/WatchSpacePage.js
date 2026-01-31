import React, { useState, useEffect, useRef } from 'react';
import apiClient from '../api/client';
import '../styles/WatchSpacePage.css';

function WatchSpacePage({ onNavigate }) {
  const [spaceId, setSpaceId] = useState('');
  const [messages, setMessages] = useState([]);
  const [totalMessages, setTotalMessages] = useState(0);
  const [currentPosition, setCurrentPosition] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showVerify, setShowVerify] = useState(true);
  const timelineRef = useRef(null);

  const handleVerifySpace = async () => {
    if (!spaceId.trim()) {
      setError('Please enter a space ID');
      return;
    }

    setLoading(true);
    setError('');
    try {
      await apiClient.get(`/space/verify/${spaceId}`);
      setShowVerify(false);
      loadMessages(0);
    } catch (err) {
      setError('Space not found. Please check the space ID.');
    } finally {
      setLoading(false);
    }
  };

  const loadMessages = async (startSeq = 0) => {
    try {
      const response = await apiClient.get(`/message/space/${spaceId}`);
      setMessages(response.messages || []);
      
      const countResponse = await apiClient.get(`/message/space/${spaceId}/count`);
      setTotalMessages(countResponse.totalMessages);
      setCurrentPosition(startSeq);
    } catch (err) {
      console.error('Failed to load messages:', err);
    }
  };

  const handleTimelineChange = (e) => {
    const newPosition = parseInt(e.target.value);
    setCurrentPosition(newPosition);
    // Load messages from this position
    loadMessages(newPosition);
  };

  const progress = totalMessages > 0 ? (currentPosition / totalMessages) * 100 : 0;

  return (
    <div className="watch-space-container">
      <button className="back-btn" onClick={() => onNavigate('landing')}>← Back</button>
      
      <div className="watch-space-card">
        <h1>👁️ Watch a Space</h1>

        {showVerify ? (
          <div className="verify-form">
            <p>Enter a space ID to view its chat history</p>
            <div className="form-group">
              <input
                type="text"
                placeholder="Enter space ID"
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
              {loading ? 'Verifying...' : 'View Space'}
            </button>
            {error && <div className="error-msg">{error}</div>}
          </div>
        ) : (
          <div className="watch-viewer">
            <div className="watch-header">
              <h2>Space: <strong>{spaceId}</strong></h2>
              <p>Total Messages: <strong>{totalMessages}</strong></p>
              <button className="change-space-btn" onClick={() => setShowVerify(true)}>
                Change Space
              </button>
            </div>

            <div className="timeline-container">
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: progress + '%' }}></div>
              </div>
              <input
                type="range"
                ref={timelineRef}
                min="0"
                max={Math.max(1, totalMessages - 1)}
                value={currentPosition}
                onChange={handleTimelineChange}
                className="timeline-slider"
              />
              <div className="timeline-labels">
                <span>Start</span>
                <span>{currentPosition} / {totalMessages}</span>
                <span>Live</span>
              </div>
            </div>

            <div className="messages-viewer">
              {messages.length === 0 ? (
                <div className="empty-state">No messages in this space yet</div>
              ) : (
                messages.map((msg, idx) => (
                  <div key={idx} className="message-item">
                    <div className="message-seq">#{msg.sequenceNumber}</div>
                    <div className="message-body">
                      <div className="message-meta">
                        <span className="message-user">{msg.userId}</span>
                        <span className="message-time">
                          {new Date(msg.sentAt).toLocaleTimeString()}
                        </span>
                      </div>
                      <div className="message-text">{msg.content}</div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="info-box">
              <p>💡 Drag the timeline to view different parts of the chat history</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default WatchSpacePage;
