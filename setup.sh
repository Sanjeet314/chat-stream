#!/bin/bash

# Chat Stream - Quick Start Script
# This script helps you get the project running quickly

echo "====================================="
echo "Chat Stream - Project Setup"
echo "====================================="
echo ""

# Check prerequisites
echo "Checking prerequisites..."

if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+"
    exit 1
else
    echo "✓ Node.js $(node -v)"
fi

if ! command -v java &> /dev/null; then
    echo "❌ Java is not installed. Please install Java 17+"
    exit 1
else
    echo "✓ Java $(java -version 2>&1 | head -1)"
fi

if ! command -v mvn &> /dev/null; then
    echo "❌ Maven is not installed. Please install Maven 3.6+"
    exit 1
else
    echo "✓ Maven $(mvn -version | head -1)"
fi

echo ""
echo "====================================="
echo "Setting up Frontend..."
echo "====================================="
cd frontend
npm install
echo "✓ Frontend dependencies installed"

echo ""
echo "====================================="
echo "Setting up Backend..."
echo "====================================="
cd ../backend
mvn clean install -q
echo "✓ Backend dependencies installed"

echo ""
echo "====================================="
echo "Setup Complete!"
echo "====================================="
echo ""
echo "To start the application:"
echo ""
echo "Terminal 1 - Start Backend:"
echo "  cd backend"
echo "  mvn spring-boot:run"
echo "  Backend will run on: http://localhost:8080"
echo ""
echo "Terminal 2 - Start Frontend:"
echo "  cd frontend"
echo "  npm run dev"
echo "  Frontend will run on: http://localhost:3000"
echo ""
echo "Then open your browser and go to: http://localhost:3000"
echo ""
