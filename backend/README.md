# Backend - Spring Boot Application

## Overview

Spring Boot REST API backend for Chat Stream application running on **port 8080**. Configured to accept requests from React frontend on port 3000.

## 📋 Project Structure

```
backend/
├── src/
│   ├── main/
│   │   ├── java/com/chatstream/
│   │   │   ├── config/
│   │   │   │   └── CorsConfig.java        # CORS configuration
│   │   │   ├── controller/
│   │   │   │   └── HealthController.java  # REST endpoints
│   │   │   └── ChatStreamApplication.java # Spring Boot main class
│   │   └── resources/
│   │       └── application.properties     # Application config
│   └── test/                              # Test files
├── pom.xml                                # Maven dependencies
└── .gitignore                             # Git ignore rules
```

## 🔧 Prerequisites

- Java 17 or higher
- Maven 3.6 or higher

Check versions:
```bash
java -version
mvn -version
```

## 🚀 Installation & Setup

### Build

```bash
cd backend
mvn clean install
```

### Run

**Development Mode:**
```bash
mvn spring-boot:run
```

**Or using JAR:**
```bash
mvn clean package
java -jar target/backend-1.0.0.jar
```

Backend will start on: `http://localhost:8080`

## 📡 API Endpoints

### Health Check
```bash
GET http://localhost:8080/api/health
```

**Response:**
```json
{
  "status": "UP",
  "timestamp": "2026-01-31T15:45:00",
  "message": "Backend is running on port 8080"
}
```

### Echo Endpoint (Testing)
```bash
POST http://localhost:8080/api/echo
Content-Type: application/json

{
  "message": "Hello from frontend"
}
```

**Response:**
```json
{
  "received": {
    "message": "Hello from frontend"
  },
  "timestamp": "2026-01-31T15:45:00"
}
```

## 🔐 CORS Configuration

CORS is configured in `src/main/java/com/chatstream/config/CorsConfig.java`:

```java
registry.addMapping("/api/**")
        .allowedOrigins("http://localhost:3000", "http://127.0.0.1:3000")
        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
        .allowedHeaders("*")
        .allowCredentials(true)
        .maxAge(3600);
```

### For Production

Update allowed origins in `CorsConfig.java`:
```java
.allowedOrigins("https://yourdomain.com")
```

## 📦 Dependencies

Main dependencies in `pom.xml`:

- **spring-boot-starter-web**: REST endpoints and MVC
- **spring-boot-devtools**: Hot reload during development
- **spring-boot-starter-test**: Testing framework

## ⚙️ Configuration

### Server Configuration (`application.properties`)

```properties
server.port=8080
spring.application.name=chatstream-backend
logging.level.root=INFO
logging.level.com.chatstream=DEBUG
server.shutdown=graceful
spring.lifecycle.timeout-per-shutdown-phase=30s
```

### Create Profile for Production

Create `src/main/resources/application-prod.properties`:

```properties
server.port=8080
logging.level.root=WARN
logging.level.com.chatstream=INFO
```

Run with profile:
```bash
mvn spring-boot:run -Dspring-boot.run.arguments="--spring.profiles.active=prod"
```

## 🧪 Adding New Endpoints

1. Create new controller class in `src/main/java/com/chatstream/controller/`

```java
@RestController
@RequestMapping("/api/messages")
public class MessageController {
    
    @GetMapping
    public ResponseEntity<?> getMessages() {
        // Implementation
        return ResponseEntity.ok(messages);
    }
    
    @PostMapping
    public ResponseEntity<?> createMessage(@RequestBody MessageDTO dto) {
        // Implementation
        return ResponseEntity.created(location).body(newMessage);
    }
}
```

2. All endpoints are automatically exposed under `/api/**`

## 🧬 Project Structure for Scaling

### Directory Organization

```
src/main/java/com/chatstream/
├── config/           # Configuration classes
├── controller/       # REST controllers
├── service/          # Business logic
├── repository/       # Database access (if needed)
├── model/            # Entity/DTO classes
├── exception/        # Custom exceptions
└── util/             # Utility classes
```

### Adding Persistence

To add database support (e.g., PostgreSQL):

1. Add dependency in `pom.xml`:
```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>
</dependency>
<dependency>
    <groupId>org.postgresql</groupId>
    <artifactId>postgresql</artifactId>
</dependency>
```

2. Update `application.properties`:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/chatstream
spring.datasource.username=username
spring.datasource.password=password
spring.jpa.hibernate.ddl-auto=update
```

## 🐳 Docker Deployment

### Build Docker Image

Create `Dockerfile`:
```dockerfile
FROM maven:3.8-openjdk-17 AS build
WORKDIR /app
COPY . .
RUN mvn clean package -DskipTests

FROM openjdk:17-jdk-slim
COPY --from=build /app/target/backend-1.0.0.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

### Build & Run

```bash
docker build -t chatstream-backend .
docker run -p 8080:8080 chatstream-backend
```

## 🔍 Testing

### Manual Testing with curl

```bash
# Health check
curl http://localhost:8080/api/health

# Echo endpoint
curl -X POST http://localhost:8080/api/echo \
  -H "Content-Type: application/json" \
  -d '{"message":"test"}'
```

### Unit Tests

Run tests:
```bash
mvn test
```

## 🚀 Deployment

### JAR Deployment

```bash
mvn clean package
java -jar target/backend-1.0.0.jar
```

### Kill Running Process

```bash
# Find process on port 8080
lsof -i :8080

# Kill process
kill -9 <PID>
```

## 📚 Learn More

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Spring Web MVC](https://docs.spring.io/spring-framework/docs/current/reference/html/web.html)
- [Building REST Services](https://spring.io/guides/gs/rest-service/)

## 🤝 Contributing

1. Create feature branches
2. Add new controllers/services for new features
3. Follow Spring Boot best practices
4. Test before committing

## 📝 Troubleshooting

### Port 8080 Already in Use

```bash
# Kill process on port 8080
lsof -ti:8080 | xargs kill -9

# Or use different port
mvn spring-boot:run -Dspring-boot.run.arguments="--server.port=8081"
```

### Build Fails

```bash
# Clear Maven cache
mvn clean
mvn install -DskipTests

# Check Java version
java -version  # Should be 17+
```

### Frontend Connection Issues

1. Verify CORS is enabled in `CorsConfig.java`
2. Check that frontend is making requests to `http://localhost:8080/api`
3. Look at application logs for errors
4. Check browser DevTools Network tab
