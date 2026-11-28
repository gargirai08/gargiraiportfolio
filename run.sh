#!/usr/bin/env bash
# Startup script for Gargi Rai's Personal Portfolio Website

DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
cd "$DIR"

echo "🌸 Starting Gargi Rai's Portfolio Website..."
echo "📍 Location: $DIR"

# Add local node binary to PATH if present
if [ -d "/Users/gargi.rai/.gemini/antigravity/tools/node-v20.18.0-darwin-arm64/bin" ]; then
  export PATH="/Users/gargi.rai/.gemini/antigravity/tools/node-v20.18.0-darwin-arm64/bin:$PATH"
fi

if command -v npm &> /dev/null; then
  echo "✨ Running in Vite Development Mode on http://localhost:3000..."
  npm run dev
elif command -v python3 &> /dev/null; then
  echo "✨ Running with Python 3 HTTP Server on http://localhost:3000..."
  python3 -m http.server 3000 --directory dist
else
  echo "👉 Simply open $DIR/dist/index.html in your browser!"
fi

