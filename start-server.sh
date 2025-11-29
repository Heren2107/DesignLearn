#!/bin/bash

# DesignLearn Platform - Start Server Script
# This script helps you start a local development server

echo "🎓 DesignLearn Platform - Starting Server"
echo "=========================================="

# Check if Python is installed
if command -v python3 &> /dev/null; then
    echo "✅ Python3 found"
    echo "Starting server on http://localhost:8000"
    echo "Press Ctrl+C to stop"
    cd "$(dirname "$0")"
    python3 -m http.server 8000
    
# Check if Python (2 or 3) is installed
elif command -v python &> /dev/null; then
    echo "✅ Python found"
    echo "Starting server on http://localhost:8000"
    echo "Press Ctrl+C to stop"
    cd "$(dirname "$0")"
    python -m http.server 8000

# Check if Node.js/npm is installed
elif command -v npm &> /dev/null; then
    echo "✅ NPM found"
    echo "Installing http-server globally..."
    npm install -g http-server
    echo "Starting server on http://localhost:8000"
    echo "Press Ctrl+C to stop"
    cd "$(dirname "$0")"
    http-server -p 8000 -o

# No server tools found
else
    echo "❌ No Python or Node.js found"
    echo ""
    echo "Please install one of the following:"
    echo "  1. Python: https://python.org"
    echo "  2. Node.js: https://nodejs.org"
    echo ""
    echo "Alternatively, just open index.html directly in your browser"
    exit 1
fi
