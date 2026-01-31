# Chat Stream - Real-Time Chat Application

A modern full-stack real-time chat application built with React frontend and Spring Boot backend. Create chat spaces, invite users, send messages in real-time with WebSocket/STOMP, and watch a timeline of messages with playback controls.

## ✨ Features

- **Create Chat Spaces**: Generate unique spaces for group conversations
- **Join Existing Spaces**: Connect to active chat rooms using space IDs
- **Real-Time Messaging**: Instant message delivery using WebSocket (STOMP over SockJS)
- **Message History**: Persistent message storage with Kafka event streaming
- **Timeline Viewer**: Watch message replay with playback controls and timeline slider
- **User Identification**: Pseudonymous chat with user IDs
- **Docker Containerization**: Full Docker Compose setup with Kafka, Zookeeper, and Spring Boot

## 📁 Project Structure

```
chat-stream/
├── frontend/          # React application (Port 3000)
│   ├── public/        # Static files
│   ├── src/
│   │   ├── api/       # API client configuration
│   │   ├── App.js     # Main React component
│   │   └── index.js   # Entry point
│   ├── package.json
│   └── .env           # Environment variables
│
└── backend/           # Spring Boot application (Port 8080)
    ├── src/
    │   ├── main/java/com/chatstream/
    │   │   ├── config/       # Configuration classes (CORS, etc.)
    │   │   ├── controller/   # REST controllers
    │   │   └── ChatStreamApplication.java
    │   └── main/resources/
    │       └── application.properties
    └── pom.xml        # Maven dependencies
```

## 🚀 Quick Start with Docker

The fastest way to run the entire stack with all services (Frontend, Backend, Kafka, Zookeeper):

```bash
# Clone and navigate to project
cd chat-stream

# Build and start all services
docker-compose up -d --build

# Verify all services are running
docker-compose ps
```

**Access the application:**
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8080/api`
- Kafka: `localhost:29092`
- Zookeeper: `localhost:2181`

To stop services:
```bash
docker-compose down
```

## 📖 Step-by-Step Usage Guide

### Step 1: Access the Application

Open your browser and navigate to `http://localhost:3000`. You'll see the landing page with three options.

### Step 2: Create a Chat Space (User 1)

1. Click **"Create Space"** button on landing page
2. Enter your **User ID** (e.g., `alice123`)
3. Click **"Create New Space"**
4. You'll receive a **Space ID** (e.g., `307018B1`)
5. Share this Space ID with others or copy it for later use
6. Click **"Enter Chat"** to join the space

### Step 3: Join an Existing Space (User 2)

1. From landing page, click **"Join Space"**
2. Enter the **Space ID** shared by User 1
3. Enter your **User ID** (e.g., `bob456`)
4. Click **"Join Space"**
5. Click **"Enter Chat"** to open the chat room

### Step 4: Real-Time Chat

1. Both users are now in the same chat space
2. **User 1** sends a message: Type message and press **"Send"** (or Enter)
3. **User 2** receives the message instantly (WebSocket connection)
4. Messages appear in real-time with timestamp and sender ID
5. All messages are stored persistently

### Step 5: View Message Timeline

1. From landing page, click **"Watch Space"**
2. Enter the **Space ID** you want to review
3. Click **"Load Timeline"**
4. Use the **Timeline Slider** to navigate through messages
5. Messages load based on your timeline position
6. View complete message history with playback controls

## 🏗️ Architecture Overview

### Technology Stack

| Component | Technology | Port |
|-----------|-----------|------|
| Frontend | React 18 + Axios + STOMP/SockJS | 3000 |
| Backend | Spring Boot 3.1.7 + WebSocket | 8080 |
| Message Queue | Apache Kafka | 29092 |
| Zookeeper | Coordination Service | 2181 |
| Database | H2 In-Memory DB | (embedded) |

### Data Flow

```
User 1 Browser ──→ Frontend (React) ──→ WebSocket (STOMP/SockJS)
                                              ↓
                                      Spring Boot Backend
                                         ↓        ↓
                                   H2 Database  Kafka Topic
                                              ↓
                                        User 2 Browser
                                      (Real-time update)
```

### Key Components

**Frontend** (`frontend/src/pages/`):
- `LandingPage.js`: Main menu and space selection
- `CreateSpacePage.js`: Space creation form
- `JoinSpacePage.js`: Join existing space form
- `ChatPage.js`: Real-time chat with STOMP subscription
- `WatchSpacePage.js`: Timeline viewer with message playback

**Backend** (`backend/src/main/java/com/chatstream/`):
- `SpaceController.java`: REST endpoints for space management
- `MessageController.java`: Message handling (REST + WebSocket)
- `WebSocketConfig.java`: STOMP endpoint and broker configuration
- `MessageService.java`: Message persistence and Kafka publishing
- `Space.java`, `Message.java`: JPA entities

### Real-Time Communication

1. **WebSocket Connection**: Frontend connects to `/ws-chat` endpoint
2. **STOMP Protocol**: Publish to `/app/chat/{spaceId}`, Subscribe to `/topic/{spaceId}`
3. **Message Broadcast**: Backend receives message, saves to H2, publishes to Kafka, broadcasts via STOMP
4. **SockJS Fallback**: Automatic fallback if WebSocket unavailable

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm
- Java 17+
- Maven 3.6+
- npm or yarn

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on: `http://localhost:3000`

**Environment file** (`.env`):
```
REACT_APP_API_URL=http://localhost:8080/api
```

### Backend Setup

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Backend runs on: `http://localhost:8080`

### Running Both Services Manually

**Terminal 1 (Backend):**
```bash
cd backend
mvn spring-boot:run
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

Then open `http://localhost:3000` in your browser.

## 📡 API Endpoints

### Space Management

**Create Space**
```bash
POST http://localhost:8080/api/space/create
Content-Type: application/json

{
  "userId": "alice123"
}
```

Response:
```json
{
  "spaceId": "307018B1",
  "creatorUserId": "alice123",
  "createdAt": "2026-01-31T15:45:00"
}
```

**Verify Space Exists**
```bash
GET http://localhost:8080/api/space/verify/307018B1
```

Response:
```json
{
  "spaceId": "307018B1",
  "exists": true
}
```

**Join Space**
```bash
POST http://localhost:8080/api/space/join/307018B1
Content-Type: application/json

{
  "userId": "bob456"
}
```

### Message Operations

**Send Message**
```bash
POST http://localhost:8080/api/message/send
Content-Type: application/json

{
  "spaceId": "307018B1",
  "userId": "alice123",
  "content": "Hello everyone!"
}
```

**Get Messages for Space**
```bash
GET http://localhost:8080/api/message/space/307018B1
```

Response:
```json
[
  {
    "id": 1,
    "spaceId": "307018B1",
    "userId": "alice123",
    "content": "Hello everyone!",
    "sentAt": "2026-01-31T15:46:00",
    "sequenceNumber": 1
  }
]
```

### Health Check
```bash
GET http://localhost:8080/api/health
```

Response:
```json
{
  "status": "UP",
  "timestamp": "2026-01-31T15:45:00",
  "message": "Backend is running on port 8080"
}
```

## 🔌 WebSocket/STOMP

### Connect to WebSocket

Endpoint: `http://localhost:8080/ws-chat`

**Frontend Connection** (using STOMP):
```javascript
const client = new Client({
  webSocketFactory: () => new SockJS('http://localhost:8080/ws-chat'),
});

client.onConnect = () => {
  // Subscribe to space messages
  client.subscribe('/topic/{spaceId}', (message) => {
    const msg = JSON.parse(message.body);
    console.log('New message:', msg);
  });
};

client.activate();
```

### Send Message via WebSocket

```javascript
client.publish({
  destination: '/app/chat/{spaceId}',
  body: JSON.stringify({
    userId: 'alice123',
    content: 'Real-time message'
  })
});
```

## 🎯 Troubleshooting

### Services Won't Start

```bash
# Check if ports are in use
lsof -i :3000     # Frontend
lsof -i :8080     # Backend
lsof -i :29092    # Kafka
lsof -i :2181     # Zookeeper

# Kill process if needed
kill -9 <PID>
```

### Frontend Can't Reach Backend

- Verify backend is running: `http://localhost:8080/api/health`
- Check `REACT_APP_API_URL` in `.env`
- Clear browser cache and reload
- Check browser console for CORS errors

### WebSocket Connection Fails

- Ensure backend is running with SimpleBrokerMessageHandler started
- Check firewall/network blocking port 8080
- Look for errors in backend logs: `docker-compose logs backend`

### Messages Not Persisting

- Check H2 database connection in backend logs
- Verify Kafka is running: `docker-compose logs kafka`
- Check message topics: `docker exec chat-stream-kafka-1 kafka-topics --list --bootstrap-server localhost:29092`

## 📊 Testing the Chat

### Manual Test (Without Docker)

1. **Terminal 1 - Backend:**
   ```bash
   cd backend && mvn spring-boot:run
   ```

2. **Terminal 2 - Frontend:**
   ```bash
   cd frontend && npm run dev
   ```

3. **Terminal 3 - Create Space:**
   ```bash
   curl -X POST http://localhost:8080/api/space/create \
     -H "Content-Type: application/json" \
     -d '{"userId": "alice123"}'
   ```

4. **Open 2 Browser Windows:**
   - Window 1: Join as alice123
   - Window 2: Join as bob456 (same space)
   - Send messages and verify real-time delivery

### Test with Docker

```bash
# All services auto-start
docker-compose up -d --build

# Check status
docker-compose ps

# View logs
docker-compose logs -f frontend
docker-compose logs -f backend

# Test API
curl http://localhost:8080/api/health
```

## 📦 Building for Production

### Frontend Build

```bash
cd frontend
npm run build
```

Output: `build/` directory (optimized React bundle)

### Backend Build

```bash
cd backend
mvn clean package
```

Output: `target/backend-1.0.0.jar` (executable JAR)

### Docker Production Build

```bash
# Build all images
docker-compose build

# Run in production mode
docker-compose -f docker-compose.yml up -d
```

## 📝 Project Configuration Files

| File | Purpose |
|------|---------|
| `frontend/package.json` | React dependencies (axios, STOMP, SockJS) |
| `frontend/.env` | Frontend environment variables |
| `backend/pom.xml` | Maven dependencies (Spring Boot, Kafka) |
| `backend/application.properties` | Backend config (port, Kafka bootstrap servers) |
| `docker-compose.yml` | Service orchestration (frontend, backend, kafka, zookeeper) |
| `.gitignore` | Git ignore patterns |

## 🔐 Security Notes

1. **CORS**: Configured for localhost:3000 in development
2. **WebSocket**: STOMP handles framing and protocol negotiation
3. **Environment Variables**: Never commit `.env` with secrets
4. **Database**: H2 in-memory (not for production)
5. **Kafka**: No authentication enabled (development only)

### Production Hardening

- Enable HTTPS/WSS for WebSocket
- Implement JWT authentication
- Use external database (PostgreSQL, MySQL)
- Enable Kafka security (SASL/SSL)
- Restrict CORS to trusted origins
- Add rate limiting on API endpoints
- Enable Spring Security for authorization

## 📚 Resources

- [React Documentation](https://react.dev)
- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [STOMP Protocol](https://stomp.github.io)
- [SockJS Documentation](https://github.com/sockjs/sockjs-client)
- [Apache Kafka](https://kafka.apache.org)
- [Docker Compose](https://docs.docker.com/compose)
- [WebSocket MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License. See LICENSE file for details.
