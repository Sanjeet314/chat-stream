/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useRef } from 'react';
import apiClient from '../api/client';
import '../styles/ChatPage.css';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

function ChatPage({ spaceData, onNavigate }) {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const messagesEndRef = useRef(null);
  const stompRef = useRef(null);

  useEffect(() => {
    if (!spaceData || !spaceData.spaceId) return;
    loadMessages();
    connectWebSocket();

    return () => {
      if (stompRef.current) {
        try {
          stompRef.current.deactivate();
        } catch (e) {
          // noop
        }
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spaceData && spaceData.spaceId]);

  const loadMessages = async () => {
    try {
      const response = await apiClient.get(`/message/space/${spaceData.spaceId}`);
      const msgs = Array.isArray(response) ? response : response.messages || [];
      setMessages(msgs);
      setLoading(false);
      setTimeout(scrollToBottom, 50);
    } catch (err) {
      console.error('Failed to load messages:', err);
      setLoading(false);
    }
  };

  const connectWebSocket = () => {
    const stompClient = new Client({
      webSocketFactory: () => new SockJS(`${window.location.protocol}//${window.location.hostname}:8080/ws-chat`),
      debug: () => {},
      reconnectDelay: 5000,
    });

    stompClient.onConnect = () => {
      stompClient.subscribe(`/topic/${spaceData.spaceId}`, (message) => {
        try {
          const payload = JSON.parse(message.body);
          setMessages((prev) => [...prev, payload]);
          setTimeout(scrollToBottom, 50);
        } catch (e) {
          console.error('Failed to parse STOMP message', e);
        }
      });
    };

    stompClient.onStompError = (err) => {
      console.error('STOMP error', err);
    };

    stompClient.activate();
    stompRef.current = stompClient;
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    try {
      await apiClient.post('/message/send', {
        spaceId: spaceData.spaceId,
        userId: spaceData.userId,
        content: inputValue,
      });

      setInputValue('');
      setError('');
    } catch (err) {
      setError('Failed to send message');
      console.error('Send message error:', err);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div className="header-info">
          <h1>💬 Chat Room</h1>
          <p>
            Space ID: <strong>{spaceData.spaceId}</strong>
          </p>
          <p>
            Your ID: <strong>{spaceData.userId}</strong>
          </p>
        </div>
        <button className="back-btn" onClick={() => onNavigate('landing')}>
          Leave ←
        </button>
      </div>

      <div className="chat-messages">
        {loading && <div className="loading">Loading messages...</div>}
        {messages.length === 0 && !loading && (
          <div className="empty-state">No messages yet. Be the first to chat! 💬</div>
        )}
        {messages.map((msg, idx) => (
          <div key={msg.id || idx} className="message">
            <div className="message-header">
              <span className="message-user">{msg.userId}</span>
              <span className="message-time">{msg.sentAt ? new Date(msg.sentAt).toLocaleTimeString() : ''}</span>
            </div>
            <div className="message-content">{msg.content}</div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form className="chat-input-form" onSubmit={handleSendMessage}>
        {error && <div className="error-msg">{error}</div>}
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type a message..."
          className="chat-input"
        />
        <button type="submit" className="send-btn">
          Send
        </button>
      </form>
    </div>
  );
}

export default ChatPage;
