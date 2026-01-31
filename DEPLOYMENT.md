# Deployment & Scaling Guide

## Table of Contents
1. [Local Development](#local-development)
2. [Production Deployment](#production-deployment)
3. [Docker Deployment](#docker-deployment)
4. [Scaling Strategy](#scaling-strategy)
5. [CI/CD Pipeline](#cicd-pipeline)

---

## Local Development

### Prerequisites
- Node.js 16+
- Java 17+
- Maven 3.6+
- npm or yarn

### Quick Start

```bash
# Run the setup script (Linux/Mac)
./setup.sh

# Or manually:

# Terminal 1: Start Backend
cd backend
mvn clean install
mvn spring-boot:run

# Terminal 2: Start Frontend
cd frontend
npm install
npm run dev

# Terminal 3: (Optional) Monitor logs
tail -f backend/logs/application.log
```

**Access the application:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:8080/api
- Health Check: http://localhost:8080/api/health

---

## Production Deployment

### Backend (Spring Boot)

#### Build JAR

```bash
cd backend
mvn clean package -DskipTests
# Creates: target/backend-1.0.0.jar
```

#### Run as Service (Linux/systemd)

Create `/etc/systemd/system/chatstream-backend.service`:

```ini
[Unit]
Description=Chat Stream Backend Service
After=network.target

[Service]
Type=simple
User=app-user
WorkingDirectory=/opt/chatstream
ExecStart=/usr/bin/java -jar /opt/chatstream/backend-1.0.0.jar
Restart=on-failure
RestartSec=10

[Install]
WantedBy=multi-user.target
```

```bash
# Enable and start service
sudo systemctl daemon-reload
sudo systemctl enable chatstream-backend
sudo systemctl start chatstream-backend

# Monitor
sudo systemctl status chatstream-backend
sudo journalctl -u chatstream-backend -f
```

#### Environment Variables for Production

Create `application-prod.properties`:

```properties
server.port=8080
logging.level.root=WARN
logging.level.com.chatstream=INFO

# Security
server.error.include-message=never
server.error.include-stacktrace=never
```

Run with production profile:
```bash
java -jar backend-1.0.0.jar --spring.profiles.active=prod
```

### Frontend (React)

#### Build Production Bundle

```bash
cd frontend
npm run build
# Creates: build/ directory
```

#### Deploy to Web Server (Nginx)

Configure `/etc/nginx/sites-available/chatstream`:

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    # Redirect to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com;

    # SSL Certificates
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    # Security Headers
    add_header Strict-Transport-Security "max-age=31536000" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;

    root /var/www/chatstream/build;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # API Proxy to Backend
    location /api/ {
        proxy_pass http://localhost:8080/api/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 365d;
        add_header Cache-Control "public, immutable";
    }
}
```

Enable and start Nginx:
```bash
sudo ln -s /etc/nginx/sites-available/chatstream /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

---

## Docker Deployment

### Prerequisites
- Docker 20.10+
- Docker Compose 1.29+

### Single Machine Deployment

```bash
# Build and run with Docker Compose
docker-compose up -d

# Check status
docker-compose ps

# View logs
docker-compose logs -f frontend
docker-compose logs -f backend

# Stop
docker-compose down
```

**Access:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:8080/api

### Multi-Server Deployment

#### Backend Server
```bash
# Build backend image
docker build -t chatstream-backend:latest ./backend

# Run backend
docker run -d \
  --name backend \
  -p 8080:8080 \
  -e SPRING_PROFILES_ACTIVE=prod \
  --restart unless-stopped \
  chatstream-backend:latest
```

#### Frontend Server
```bash
# Build frontend image
docker build -t chatstream-frontend:latest ./frontend

# Run frontend
docker run -d \
  --name frontend \
  -p 3000:3000 \
  -e REACT_APP_API_URL=http://backend-server-ip:8080/api \
  --restart unless-stopped \
  chatstream-frontend:latest
```

### Kubernetes Deployment

Create `k8s-deployment.yaml`:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: chatstream-backend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: chatstream-backend
  template:
    metadata:
      labels:
        app: chatstream-backend
    spec:
      containers:
      - name: backend
        image: chatstream-backend:latest
        ports:
        - containerPort: 8080
        env:
        - name: SPRING_PROFILES_ACTIVE
          value: "prod"
        resources:
          requests:
            memory: "512Mi"
            cpu: "250m"
          limits:
            memory: "1Gi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /api/health
            port: 8080
          initialDelaySeconds: 30
          periodSeconds: 10

---
apiVersion: v1
kind: Service
metadata:
  name: chatstream-backend-service
spec:
  selector:
    app: chatstream-backend
  ports:
  - protocol: TCP
    port: 8080
    targetPort: 8080
  type: LoadBalancer
```

Deploy:
```bash
kubectl apply -f k8s-deployment.yaml
kubectl get pods
kubectl get services
```

---

## Scaling Strategy

### Horizontal Scaling

#### Backend (Java Microservice)
1. **Scale Backend Instances**
   - Run multiple backend containers
   - Use load balancer (HAProxy, Nginx, AWS ELB)
   - Each instance on same port (8080)

2. **Load Balancer Config (Nginx)**
   ```nginx
   upstream backend {
       server backend1:8080 weight=1;
       server backend2:8080 weight=1;
       server backend3:8080 weight=1;
   }

   server {
       listen 8080;
       location / {
           proxy_pass http://backend;
       }
   }
   ```

#### Frontend (React)
1. **Scale Frontend Instances**
   - Deploy to multiple CDN edges
   - Use content delivery network (CloudFront, Cloudflare)
   - Static files cached globally

2. **CDN Configuration**
   - Origin: Your Nginx web server
   - Cache: Static assets (.js, .css, images)
   - TTL: 1 year for hashed files, 1 hour for index.html

### Database Scaling (Optional)
If adding database:

```bash
# Master-Slave Replication
PostgreSQL/MySQL Master-Slave setup

# Read Replicas
- Writes to: Primary database
- Reads from: Replica servers
```

### Caching Strategy

```bash
# Redis Cache Layer
docker run -d --name redis -p 6379:6379 redis:latest

# Spring Boot Redis Integration
# Add dependency: spring-boot-starter-data-redis
```

---

## CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Build and Deploy

on:
  push:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
    - uses: actions/checkout@v2

    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'

    - name: Setup Java
      uses: actions/setup-java@v2
      with:
        java-version: '17'
        distribution: 'adopt'

    - name: Build Frontend
      run: |
        cd frontend
        npm install
        npm run build

    - name: Build Backend
      run: |
        cd backend
        mvn clean package -DskipTests

    - name: Push Docker Images
      run: |
        docker build -t ${{ secrets.DOCKER_REGISTRY }}/frontend:latest ./frontend
        docker build -t ${{ secrets.DOCKER_REGISTRY }}/backend:latest ./backend
        docker push ${{ secrets.DOCKER_REGISTRY }}/frontend:latest
        docker push ${{ secrets.DOCKER_REGISTRY }}/backend:latest

    - name: Deploy to Production
      run: |
        # Your deployment script here
        ssh user@prod-server 'cd /opt/chatstream && docker-compose pull && docker-compose up -d'
```

### Testing Pipeline

```bash
# Pre-deployment checks
npm run test            # Frontend tests
npm run build          # Frontend build

mvn test               # Backend unit tests
mvn package           # Backend build
```

---

## Monitoring & Logging

### Backend Logging

```java
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@RestController
public class MyController {
    private static final Logger logger = LoggerFactory.getLogger(MyController.class);

    @GetMapping("/api/data")
    public ResponseEntity<?> getData() {
        logger.info("Fetching data");
        // Implementation
    }
}
```

### Frontend Error Tracking

```javascript
// Sentry Integration
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  tracesSampleRate: 1.0,
});
```

### Health Checks

```bash
# Backend
curl http://backend-ip:8080/api/health

# Frontend
curl http://frontend-ip:3000/
```

---

## Troubleshooting

### Port Conflicts
```bash
# Kill process on port
lsof -ti:8080 | xargs kill -9
```

### Docker Issues
```bash
# View logs
docker logs -f container-name

# Restart
docker restart container-name

# Clean up
docker system prune -a
```

### Network Issues
```bash
# Test connectivity
curl -v http://backend-ip:8080/api/health

# Check DNS
nslookup yourdomain.com
```

---

## Security Checklist

- [ ] Enable HTTPS/SSL
- [ ] Configure firewall rules
- [ ] Use environment variables for secrets
- [ ] Implement authentication (JWT/OAuth)
- [ ] Add rate limiting
- [ ] Enable CORS properly (whitelist origins)
- [ ] Keep dependencies updated
- [ ] Use container scanning
- [ ] Implement logging and monitoring
- [ ] Regular backups

---

## Quick Reference

| Task | Command |
|------|---------|
| Local dev | `./setup.sh` |
| Build prod | `docker-compose up -d` |
| View logs | `docker-compose logs -f` |
| Stop all | `docker-compose down` |
| SSH to server | `ssh user@prod-server` |
| Check health | `curl http://localhost:8080/api/health` |

