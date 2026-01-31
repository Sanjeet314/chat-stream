# Project Architecture Overview

## System Architecture

```
┌────────────────────────────────────────────────────────────────────────────┐
│                          CLIENT BROWSER                                     │
│                        http://localhost:3000                               │
└────────────────────────────────────────────────────────────────────────────┘
                                    ↓
                            (HTTP Requests)
                                    ↓
┌────────────────────────────────────────────────────────────────────────────┐
│                     FRONTEND SERVICE (React)                               │
│                         Port: 3000                                          │
│  ┌─────────────────────────────────────────────────────────────────────┐  │
│  │ React Application                                                    │  │
│  │ ├── App.js (Main Component)                                         │  │
│  │ ├── API Client (axios) - communicates with backend                 │  │
│  │ ├── UI Components                                                   │  │
│  │ └── Styling (CSS)                                                   │  │
│  └─────────────────────────────────────────────────────────────────────┘  │
│                                                                              │
│  Configuration:                                                             │
│  • .env file: REACT_APP_API_URL=http://localhost:8080/api                │
│  • Built with: create-react-app, react-scripts                            │
│  • Development: npm run dev                                               │
│  • Production: npm run build                                              │
└────────────────────────────────────────────────────────────────────────────┘
                                    ↕
                        (CORS-enabled HTTP requests)
                                    ↕
┌────────────────────────────────────────────────────────────────────────────┐
│                    BACKEND SERVICE (Spring Boot)                           │
│                         Port: 8080                                          │
│  ┌─────────────────────────────────────────────────────────────────────┐  │
│  │ Spring Boot REST API                                                │  │
│  │ ├── ChatStreamApplication.java (Entry point)                       │  │
│  │ ├── Controllers                                                     │  │
│  │ │   └── HealthController.java                                      │  │
│  │ ├── Configuration                                                   │  │
│  │ │   └── CorsConfig.java (CORS setup)                              │  │
│  │ └── API Endpoints                                                   │  │
│  │     ├── GET /api/health                                            │  │
│  │     └── POST /api/echo                                             │  │
│  └─────────────────────────────────────────────────────────────────────┘  │
│                                                                              │
│  Configuration:                                                             │
│  • application.properties: Server port 8080                               │
│  • CORS: Allows http://localhost:3000                                     │
│  • Built with: Spring Boot 3.1.7, Java 17                                │
│  • Development: mvn spring-boot:run                                       │
│  • Production: mvn clean package                                          │
└────────────────────────────────────────────────────────────────────────────┘
```

## Communication Flow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          USER ACTION                                        │
│                   (Click button in React app)                              │
└─────────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────────┐
│                     FRONTEND LOGIC                                          │
│        import apiClient from './api/client'                               │
│        apiClient.get('/health')                                           │
└─────────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────────┐
│                        API CLIENT                                           │
│     Base URL: http://localhost:8080/api                                   │
│     Headers: Content-Type: application/json                              │
│     (Axios interceptors handle request/response)                         │
└─────────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────────┐
│                      CORS VALIDATION                                        │
│     Origin: http://localhost:3000 ✓ (Allowed in CorsConfig.java)         │
└─────────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────────┐
│                   BACKEND ROUTING                                           │
│     Request: GET /api/health                                              │
│     Router: @RequestMapping("/api")                                      │
│     Handler: @GetMapping("/health")                                      │
└─────────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────────┐
│                    BUSINESS LOGIC                                           │
│     HealthController.health()                                             │
│     Prepares response: {status, timestamp, message}                      │
└─────────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────────┐
│                    JSON RESPONSE                                            │
│     {                                                                       │
│       "status": "UP",                                                      │
│       "timestamp": "2026-01-31T15:45:00",                                 │
│       "message": "Backend is running on port 8080"                        │
│     }                                                                       │
└─────────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────────┐
│                  API CLIENT PROCESSING                                      │
│     Interceptors process response                                         │
│     Return data to React component                                        │
└─────────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────────┐
│                   UI UPDATE                                                 │
│     React component updates state                                         │
│     Shows "Backend is running ✓"                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

## Directory Structure

```
chat-stream/
│
├── 📄 README.md                    # Main project documentation
├── 📄 QUICKSTART.md               # 5-minute quick start guide
├── 📄 DEPLOYMENT.md               # Production deployment guide
├── 📄 docker-compose.yml          # Docker Compose setup
├── 📄 setup.sh                    # Quick setup script
├── 📄 .gitignore                  # Git ignore rules
│
├── 📁 frontend/                   # React Application
│   ├── 📁 public/
│   │   └── 📄 index.html          # HTML entry point
│   │
│   ├── 📁 src/
│   │   ├── 📁 api/
│   │   │   └── 📄 client.js       # Axios API client
│   │   ├── 📄 App.js              # Main React component
│   │   ├── 📄 App.css             # App styling
│   │   ├── 📄 index.js            # React entry point
│   │   └── 📄 index.css           # Global styles
│   │
│   ├── 📄 package.json            # npm dependencies
│   ├── 📄 .env                    # Development config
│   ├── 📄 Dockerfile              # Docker build config
│   └── 📄 README.md               # Frontend documentation
│
└── 📁 backend/                    # Spring Boot Application
    ├── 📁 src/main/
    │   ├── 📁 java/com/chatstream/
    │   │   ├── 📄 ChatStreamApplication.java    # Main class
    │   │   ├── 📁 config/
    │   │   │   └── 📄 CorsConfig.java          # CORS config
    │   │   └── 📁 controller/
    │   │       └── 📄 HealthController.java    # API endpoints
    │   │
    │   └── 📁 resources/
    │       └── 📄 application.properties       # Server config
    │
    ├── 📄 pom.xml                # Maven dependencies
    ├── 📄 Dockerfile             # Docker build config
    └── 📄 README.md              # Backend documentation
```

## Data Flow Diagram

```
┌──────────────────────────────────────────────────────────────────────┐
│                        REQUEST FLOW                                  │
├──────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  React Component                                                    │
│  └── User clicks "Check Health"                                   │
│      └── Calls: apiClient.get('/health')                          │
│          └── Axios sends: GET http://localhost:8080/api/health    │
│              └── Browser sends HTTP request with headers:          │
│                  - Origin: http://localhost:3000                   │
│                  - Content-Type: application/json                  │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘
                                  ↓
┌──────────────────────────────────────────────────────────────────────┐
│                      SPRING BOOT BACKEND                             │
├──────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  CORS Filter (CorsConfig.java)                                     │
│  └── Checks origin: http://localhost:3000 ✓                       │
│      └── Adds CORS headers to response                            │
│          └── Access-Control-Allow-Origin: http://localhost:3000   │
│                                                                      │
│  Controller Mapping                                                 │
│  └── Matches @RequestMapping("/api")                              │
│      └── Matches @GetMapping("/health")                           │
│          └── Calls: HealthController.health()                    │
│              └── Creates response JSON                             │
│                  └── Returns: ResponseEntity.ok(response)         │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘
                                  ↓
┌──────────────────────────────────────────────────────────────────────┐
│                        RESPONSE FLOW                                 │
├──────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  Spring Boot sends:                                                 │
│  - Status: 200 OK                                                   │
│  - Headers:                                                         │
│    * Content-Type: application/json                                │
│    * Access-Control-Allow-Origin: http://localhost:3000           │
│  - Body:                                                            │
│    {                                                                │
│      "status": "UP",                                               │
│      "timestamp": "2026-01-31T15:45:00",                          │
│      "message": "Backend is running on port 8080"                 │
│    }                                                                │
│                                                                      │
│  Browser receives response                                         │
│  └── Checks CORS headers ✓                                         │
│      └── Passes data to Axios                                     │
│          └── Interceptor processes response                       │
│              └── Returns data to React component                  │
│                  └── Component updates state                      │
│                      └── UI shows: "Backend is running ✓"        │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘
```

## Port Mapping

```
┌─────────────────────────────────────────────────┐
│          Service         │  Port  │  Protocol  │
├─────────────────────────────────────────────────┤
│  React Frontend         │  3000  │  HTTP      │
│  Spring Boot Backend    │  8080  │  HTTP      │
│  Docker (Frontend)      │  3000  │  HTTP      │
│  Docker (Backend)       │  8080  │  HTTP      │
└─────────────────────────────────────────────────┘
```

## Scaling Architecture

```
                    ┌─────────────────┐
                    │   CDN / Cache   │
                    │   (Optional)    │
                    └────────┬────────┘
                             │
        ┌────────────────────┼────────────────────┐
        ↓                    ↓                    ↓
    ┌───────┐            ┌───────┐            ┌───────┐
    │Frontend1           │Frontend2           │Frontend3
    │ :3000  │            │ :3000  │            │ :3000  │
    └───┬───┘            └───┬───┘            └───┬───┘
        │                    │                    │
        └────────────────────┼────────────────────┘
                             │
                    ┌────────▼────────┐
                    │  Load Balancer  │
                    │  (Nginx/HAProxy)│
                    └────────┬────────┘
                             │
        ┌────────────────────┼────────────────────┐
        ↓                    ↓                    ↓
    ┌──────────┐         ┌──────────┐         ┌──────────┐
    │Backend 1 │         │Backend 2 │         │Backend 3 │
    │ :8080    │         │ :8080    │         │ :8080    │
    └──────────┘         └──────────┘         └──────────┘
        │                    │                    │
        └────────────────────┼────────────────────┘
                             │
                    ┌────────▼────────┐
                    │  Database       │
                    │  (Optional)     │
                    └─────────────────┘
```

## Key Integration Points

### 1. Frontend → Backend Communication

**File:** `frontend/src/api/client.js`

```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});
```

### 2. Backend CORS Configuration

**File:** `backend/src/main/java/com/chatstream/config/CorsConfig.java`

```java
registry.addMapping("/api/**")
        .allowedOrigins("http://localhost:3000")
        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS");
```

### 3. Environment Configuration

**Frontend:** `.env` - `REACT_APP_API_URL=http://localhost:8080/api`

**Backend:** `application.properties` - `server.port=8080`

---

## Technology Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **UI Framework** | React | 18.2.0 | User interface |
| **HTTP Client** | Axios | 1.6.0 | API communication |
| **Build Tool** | react-scripts | 5.0.1 | Frontend build |
| **Backend Framework** | Spring Boot | 3.1.7 | REST API server |
| **Language** | Java | 17 | Backend language |
| **Build Tool** | Maven | 3.6+ | Backend build |
| **Runtime** | Node.js | 16+ | Frontend runtime |
| **Containerization** | Docker | 20.10+ | Container support |
| **Orchestration** | Docker Compose | 1.29+ | Multi-container setup |

