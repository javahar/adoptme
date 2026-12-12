#!/bin/bash

echo "Starting Pet Adoption App locally..."

# Start PostgreSQL with Docker
echo "Starting PostgreSQL database..."
docker run -d --name adoptme-postgres \
  -e POSTGRES_DB=adoptme \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=password \
  -p 5432:5432 \
  postgres:15

echo "Waiting for PostgreSQL to be ready..."
sleep 10

# Start Spring Boot application
echo "Starting Spring Boot application..."
java -jar target/adoptme-0.0.1-SNAPSHOT.jar

echo "Application started! Access at http://localhost:8080"