# Chat Stream - Full Stack Application

A modern full-stack application with React frontend and Spring Boot backend, designed for independent scaling and isolated services.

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
```

**Start development server:**
```bash
npm run dev
```

Frontend runs on: `http://localhost:3000`

Environment file (`.env`):
```
REACT_APP_API_URL=http://localhost:8080/api
```

### Backend Setup

```bash
cd backend
mvn clean install
```

**Start Spring Boot application:**
```bash
mvn spring-boot:run
```

Backend runs on: `http://localhost:8080`

## 📡 Architecture

### Communication

- **Frontend** → **Backend**: HTTP requests via axios to `http://localhost:8080/api`
- **CORS Configuration**: Enabled in `CorsConfig.java` for port 3000
- **API Endpoints**: All prefixed with `/api`

### Ports

| Service | Port | Purpose |
|---------|------|---------|
| React Frontend | 3000 | UI & client logic |
| Spring Backend | 8080 | REST API & business logic |

## 🔧 Configuration

### Frontend Configuration

**API Client** (`src/api/client.js`):
- Base URL: `http://localhost:8080/api`
- Configurable via `REACT_APP_API_URL` environment variable
- Includes request/response interceptors

**Environment Variables** (`.env`):
```
REACT_APP_API_URL=http://localhost:8080/api
REACT_APP_ENV=development
```

### Backend Configuration

**CORS Config** (`src/main/java/com/chatstream/config/CorsConfig.java`):
- Allows requests from `http://localhost:3000`
- Supports all HTTP methods: GET, POST, PUT, DELETE, OPTIONS
- Credentials enabled for auth tokens

**Server Config** (`src/main/resources/application.properties`):
```
server.port=8080
spring.application.name=chatstream-backend
```

## 🧪 Available API Endpoints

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

## 🚀 Scaling & Deployment

### Independent Scaling

Since frontend and backend are on different ports/IPs:

**Scale Frontend:**
- Run multiple instances on different machines
- Use load balancer (nginx, HAProxy)
- Update `REACT_APP_API_URL` to backend service URL

**Scale Backend:**
- Run multiple Spring Boot instances
- Use container orchestration (Docker, Kubernetes)
- Use API Gateway for load balancing

### Environment Configuration for Production

**Frontend (.env.production):**
```
REACT_APP_API_URL=https://api.yourdomain.com
REACT_APP_ENV=production
```

**Backend (application-prod.properties):**
```
server.port=8080
cors.allowed-origins=https://yourdomain.com
```

## 📦 Building for Production

### Frontend Build

```bash
cd frontend
npm run build
```

Output: `build/` directory ready for deployment

### Backend Build

```bash
cd backend
mvn clean package
```

Output: `target/backend-1.0.0.jar` ready for deployment

## 🐳 Docker Deployment (Optional)

### Frontend Dockerfile
```dockerfile
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 3000
CMD ["nginx", "-g", "daemon off;"]
```

### Backend Dockerfile
```dockerfile
FROM maven:3.8-openjdk-17 AS build
WORKDIR /app
COPY . .
RUN mvn clean package -DskipTests

FROM openjdk:17-jdk-slim
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

## 📝 Development Tips

### Frontend Development
- Hot reload enabled with `react-scripts`
- Use Redux or Context API for state management
- Axios handles all HTTP requests with interceptors

### Backend Development
- Spring DevTools enabled for hot reload
- Add new controllers in `src/main/java/com/chatstream/controller/`
- Add configuration in `src/main/java/com/chatstream/config/`

### Testing the Connection

1. Start backend: `mvn spring-boot:run` (Terminal 1)
2. Start frontend: `npm run dev` (Terminal 2)
3. Open `http://localhost:3000` in browser
4. Check console for "Backend is running ✓" message

## 🔐 Security Considerations

1. **CORS**: Only allow trusted origins in production
2. **Environment Variables**: Never commit `.env` with secrets
3. **Authentication**: Implement JWT/OAuth for API security
4. **HTTPS**: Use SSL/TLS in production
5. **Input Validation**: Validate all user inputs server-side

## 📚 Resources

- [React Documentation](https://react.dev)
- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Axios Documentation](https://axios-http.com)
- [CORS Explained](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)

## 📄 License

This project is licensed under the MIT License.
