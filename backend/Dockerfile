FROM maven:3.8-openjdk-17-slim AS build

WORKDIR /app

# Copy POM file
COPY pom.xml .

# Download dependencies
RUN mvn dependency:go-offline -B

# Copy source code
COPY src ./src

# Build application
RUN mvn clean package -DskipTests

# Production stage
FROM eclipse-temurin:17-jdk

WORKDIR /app

# Copy JAR from builder
COPY --from=build /app/target/*.jar app.jar

# Expose port
EXPOSE 8080

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD java -cp /app/app.jar -c "import java.net.URL; new URL(\"http://localhost:8080/api/health\").openConnection()" || exit 1

# Run the application
ENTRYPOINT ["java", "-jar", "app.jar"]
