# 📚 Chat Stream - Documentation Index

## 🚀 Getting Started
- **[QUICKSTART.md](QUICKSTART.md)** ⭐ **START HERE** - Get the app running in 5 minutes
  - 3 quick options to run the project
  - Troubleshooting common issues
  - Architecture overview

## 📖 Project Documentation
- **[README.md](README.md)** - Complete project overview
  - Full feature list
  - Project structure
  - Configuration guide
  - Security considerations

- **[ARCHITECTURE.md](ARCHITECTURE.md)** - Technical architecture
  - System architecture diagrams
  - Communication flow
  - Directory structure
  - Scaling architecture
  - Technology stack

- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Production deployment
  - Local development setup
  - Production deployment guide
  - Docker deployment
  - Kubernetes setup
  - Scaling strategies
  - CI/CD pipeline
  - Monitoring & logging

## 📁 Service Documentation

### Frontend (React)
- **[frontend/README.md](frontend/README.md)** - React frontend guide
  - Installation & setup
  - API communication
  - Environment variables
  - Dependency list
  - Troubleshooting
  - Development tips

**Key Files:**
- `frontend/src/App.js` - Main React component
- `frontend/src/api/client.js` - Axios API client configuration
- `frontend/.env` - Environment configuration
- `frontend/package.json` - Dependencies

### Backend (Spring Boot)
- **[backend/README.md](backend/README.md)** - Spring Boot backend guide
  - Installation & setup
  - API endpoints
  - CORS configuration
  - Adding new endpoints
  - Database integration
  - Docker deployment

**Key Files:**
- `backend/src/main/java/com/chatstream/ChatStreamApplication.java` - Main class
- `backend/src/main/java/com/chatstream/config/CorsConfig.java` - CORS setup
- `backend/src/main/java/com/chatstream/controller/HealthController.java` - API endpoints
- `backend/src/main/resources/application.properties` - Server configuration

## ⚡ Quick Commands

### Frontend
```bash
cd frontend
npm install              # Install dependencies
npm run dev             # Start development server (port 3000)
npm run build           # Build for production
npm test               # Run tests
```

### Backend
```bash
cd backend
mvn clean install      # Install dependencies
mvn spring-boot:run    # Start development server (port 8080)
mvn clean package      # Build for production
mvn test              # Run tests
```

### Docker
```bash
docker-compose up -d      # Start both services
docker-compose down       # Stop both services
docker-compose logs -f    # View logs
```

### Setup
```bash
./setup.sh            # Run automated setup (Linux/Mac)
```

## 🔧 Configuration Guide

### Frontend Configuration
- **Environment File:** `frontend/.env`
- **API URL:** `REACT_APP_API_URL=http://localhost:8080/api`
- **API Client:** `frontend/src/api/client.js`

### Backend Configuration
- **Server Config:** `backend/src/main/resources/application.properties`
- **Server Port:** `server.port=8080`
- **CORS Setup:** `backend/src/main/java/com/chatstream/config/CorsConfig.java`
- **Allowed Origins:** `http://localhost:3000`

## 📡 Available APIs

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

### Echo Endpoint (Test)
```bash
POST http://localhost:8080/api/echo
Content-Type: application/json

{
  "message": "Hello from frontend"
}
```

## 🏗️ Project Structure

```
chat-stream/
├── INDEX.md                      # This file
├── README.md                     # Main documentation
├── QUICKSTART.md                 # Quick start guide
├── ARCHITECTURE.md               # Technical architecture
├── DEPLOYMENT.md                 # Production guide
├── docker-compose.yml            # Docker setup
├── setup.sh                      # Setup script
├── .gitignore
│
├── frontend/                     # React Application (Port 3000)
│   ├── README.md
│   ├── package.json
│   ├── .env
│   ├── Dockerfile
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.js
│       ├── api/
│       │   └── client.js
│       └── ...
│
└── backend/                      # Spring Boot Application (Port 8080)
    ├── README.md
    ├── pom.xml
    ├── Dockerfile
    └── src/
        └── main/
            ├── java/com/chatstream/
            │   ├── ChatStreamApplication.java
            │   ├── config/
            │   │   └── CorsConfig.java
            │   └── controller/
            │       └── HealthController.java
            └── resources/
                └── application.properties
```

## 🎯 Common Tasks

### I want to...

**Start developing locally**
→ Read [QUICKSTART.md](QUICKSTART.md) - Option 1

**Understand the architecture**
→ Read [ARCHITECTURE.md](ARCHITECTURE.md)

**Add a new API endpoint**
→ See backend/README.md - "Adding New Endpoints"

**Deploy to production**
→ Read [DEPLOYMENT.md](DEPLOYMENT.md)

**Use Docker**
→ See [DEPLOYMENT.md](DEPLOYMENT.md) - Docker section

**Scale the services**
→ Read [DEPLOYMENT.md](DEPLOYMENT.md) - Scaling Strategy

**Configure for my domain**
→ See [DEPLOYMENT.md](DEPLOYMENT.md) - Production Deployment

**Set up a database**
→ See backend/README.md - "Adding Persistence"

**Troubleshoot connection issues**
→ See [QUICKSTART.md](QUICKSTART.md) - Troubleshooting

## 🌐 Service Ports

| Service | Port | URL | Purpose |
|---------|------|-----|---------|
| React Frontend | 3000 | http://localhost:3000 | User interface |
| Spring Backend | 8080 | http://localhost:8080 | REST API |
| API Base | 8080 | http://localhost:8080/api | All API endpoints |

## 🔐 Security Checklist

- [ ] HTTPS/SSL enabled in production
- [ ] CORS origins whitelist configured
- [ ] Environment variables for secrets
- [ ] Authentication implemented (JWT/OAuth)
- [ ] Input validation on backend
- [ ] Error handling without exposing details
- [ ] Dependencies kept updated
- [ ] Rate limiting implemented
- [ ] Logging and monitoring enabled
- [ ] Database backups configured

## 📊 Architecture at a Glance

```
Browser (localhost:3000)
        ↕ HTTP + CORS
React Frontend (port 3000)
        ↕ HTTP Requests
Load Balancer (if scaled)
        ↕ HTTP
Spring Boot Backend (port 8080)
        ↕ SQL (if database added)
Database (optional)
```

## 🆘 Quick Help

**Backend won't start?**
- Check port 8080 is free: `lsof -ti:8080`
- Ensure Java 17+ is installed: `java -version`
- Check Maven: `mvn -version`

**Frontend won't connect to backend?**
- Verify `REACT_APP_API_URL` in `.env`
- Check backend is running on port 8080
- Look for CORS errors in browser console
- Verify `CorsConfig.java` allows localhost:3000

**Port already in use?**
- Frontend: `lsof -ti:3000 | xargs kill -9`
- Backend: `lsof -ti:8080 | xargs kill -9`

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Axios Documentation](https://axios-http.com)
- [Docker Documentation](https://docs.docker.com)
- [CORS Explained](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)

---

**Need help?** Check the service-specific READMEs or run the setup script!

**Happy coding! 🎉**
