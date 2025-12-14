#!/bin/bash
# Simple script to start a local web server for development

echo "🌐 Starting local web server..."
echo "📁 Serving files from: $(pwd)"
echo ""

# Check if Python 3 is available
if command -v python3 &> /dev/null; then
    echo "✓ Using Python 3"
    echo "🔗 Open your browser to: http://localhost:8000"
    echo "📄 Main page: http://localhost:8000/index.html"
    echo "📜 Lore page: http://localhost:8000/lore.html"
    echo "🗺️  Map page: http://localhost:8000/map.html"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo ""
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "✓ Using Python 2"
    echo "🔗 Open your browser to: http://localhost:8000"
    echo "📄 Main page: http://localhost:8000/index.html"
    echo "📜 Lore page: http://localhost:8000/lore.html"
    echo "🗺️  Map page: http://localhost:8000/map.html"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo ""
    python -m SimpleHTTPServer 8000
else
    echo "❌ Python not found!"
    echo "Please install Python or use another method to run a local server."
    exit 1
fi
