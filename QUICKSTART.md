# Quick Start Guide

## 🚀 Get Running in 5 Minutes

### Option 1: Direct Local Development (Recommended for Development)

**Terminal 1 - Backend:**
```bash
cd /home/sanjeet/chat-stream/backend
mvn clean install
mvn spring-boot:run
```

**Terminal 2 - Frontend:**
```bash
cd /home/sanjeet/chat-stream/frontend
npm install
npm run dev
```

**Open browser:** http://localhost:3000

---

### Option 2: Using Setup Script

```bash
cd /home/sanjeet/chat-stream
./setup.sh
```

Then follow the terminal output instructions.

---

### Option 3: Docker Compose (Recommended for Production)

```bash
cd /home/sanjeet/chat-stream
docker-compose up -d
```

Access:
- Frontend: http://localhost:3000
- API Health: http://localhost:8080/api/health

---

## 📁 Project Layout

```
/home/sanjeet/chat-stream/
├── frontend/              # React App (Port 3000)
│   ├── src/
│   │   ├── App.js        # Main component
│   │   ├── api/client.js # API configuration
│   │   └── ...
│   ├── package.json
│   ├── .env              # Config for localhost
│   └── Dockerfile        # For Docker
│
├── backend/              # Spring Boot (Port 8080)
│   ├── src/
│   │   ├── main/java/com/chatstream/
│   │   │   ├── config/CorsConfig.java  # CORS for localhost:3000
│   │   │   └── controller/HealthController.java
│   │   └── main/resources/
│   │       └── application.properties
│   ├── pom.xml
│   └── Dockerfile        # For Docker
│
├── README.md             # Full documentation
├── DEPLOYMENT.md         # Production guide
├── docker-compose.yml    # Docker setup
└── setup.sh             # Quick setup script
```

---

## 🔧 Configuration

### Frontend Communicates with Backend

**File:** `frontend/src/api/client.js`

Base URL: `http://localhost:8080/api`

To change in production, update `REACT_APP_API_URL` in `.env` or `.env.production`

### Backend Allows Frontend Requests

**File:** `backend/src/main/java/com/chatstream/config/CorsConfig.java`

Configured for: `http://localhost:3000`

For production, update allowed origins in this file.

---

## 📡 Available APIs

### Health Check
```bash
curl http://localhost:8080/api/health
```

### Echo (Test Backend)
```bash
curl -X POST http://localhost:8080/api/echo \
  -H "Content-Type: application/json" \
  -d '{"message":"hello"}'
```

---

## 🎯 Key Features

✅ **Isolated Services:**
- Frontend on port 3000 (React)
- Backend on port 8080 (Spring Boot)
- Can scale independently

✅ **CORS Configured:**
- Frontend can call backend
- Configured for localhost development
- Easy to update for production

✅ **Production Ready:**
- Docker support
- Kubernetes ready
- Environment configuration
- Error handling

✅ **Fully Documented:**
- README.md - Overview
- frontend/README.md - React setup
- backend/README.md - Spring setup
- DEPLOYMENT.md - Production guide

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Kill process on port 8080
lsof -ti:8080 | xargs kill -9
```

### Backend Not Responding
1. Check backend is running: `mvn spring-boot:run`
2. Verify port 8080 is open
3. Check `http://localhost:8080/api/health`
4. Look at backend logs for errors

### Frontend Can't Connect to Backend
1. Check `REACT_APP_API_URL` in `.env`
2. Verify backend is actually running
3. Check browser console for CORS errors
4. Ensure CORS is enabled in `CorsConfig.java`

---

## 📚 Next Steps

1. **Explore the code:**
   - `frontend/src/App.js` - React component
   - `backend/src/main/java/com/chatstream/controller/HealthController.java` - API endpoints

2. **Add features:**
   - Create new React components in `frontend/src/`
   - Add new REST controllers in `backend/src/main/java/com/chatstream/controller/`

3. **Production deployment:**
   - Read [DEPLOYMENT.md](DEPLOYMENT.md)
   - Configure environment for your domain
   - Use Docker for consistent deployment

4. **Database (Optional):**
   - Add Spring Data JPA to backend
   - Configure PostgreSQL/MySQL
   - Create entities and repositories

---

## 📖 Full Documentation

- **[README.md](README.md)** - Complete project overview
- **[frontend/README.md](frontend/README.md)** - React frontend guide
- **[backend/README.md](backend/README.md)** - Spring Boot backend guide
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Production & scaling guide

---

## 💡 Architecture Summary

```
┌─────────────────────────────────────────┐
│  Browser                                │
│  http://localhost:3000                  │
│  ┌─────────────────────────────────┐   │
│  │  React Frontend                 │   │
│  │  ├── App Component              │   │
│  │  ├── API Client (axios)         │   │
│  │  └── UI Components              │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
              ↓ HTTP ↑
      (CORS Enabled for :3000)
              ↓ ↑
┌─────────────────────────────────────────┐
│  Backend                                │
│  http://localhost:8080                  │
│  ┌─────────────────────────────────┐   │
│  │  Spring Boot REST API           │   │
│  │  ├── Controllers                │   │
│  │  ├── CORS Config                │   │
│  │  ├── Health Check               │   │
│  │  └── Business Logic             │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

---

## ✨ You're All Set!

Your project is ready to go. Pick an option above to get started:

1. **For Development:** Use direct terminal commands (Option 1)
2. **For Quick Setup:** Run the setup script (Option 2)
3. **For Production/Docker:** Use Docker Compose (Option 3)

Happy coding! 🎉
