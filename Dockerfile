# Stage 1: Build React (Vite) + Spring Boot fat JAR
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app

# Copy Maven & Frontend manifests first for better layer caching
COPY pom.xml .
COPY frontend/package.json frontend/
RUN mvn dependency:go-offline -B

# Copy full source and build React + Spring Boot
COPY frontend ./frontend
COPY src ./src
RUN mvn clean package -DskipTests

# Stage 2: Lightweight JRE Runtime
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar

EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
