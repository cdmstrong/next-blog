#!/bin/sh
set -e

# Start Next.js server in background
node server.js &
SERVER_PID=$!

# Wait for server to be healthy
echo "Waiting for server to start..."
for i in $(seq 1 30); do
  if wget --spider -q http://127.0.0.1:3000 2>/dev/null; then
    echo "Server is up!"
    break
  fi
  if [ $i -eq 30 ]; then
    echo "Server failed to start within 30 seconds"
    kill $SERVER_PID 2>/dev/null
    exit 1
  fi
  sleep 1
done

# Bust ISR cache so volume-mounted content is visible immediately
if [ -n "$REVALIDATE_SECRET" ]; then
  echo "Busting ISR cache..."
  wget -q -O- --post-data="" "http://127.0.0.1:3000/api/revalidate?secret=$REVALIDATE_SECRET" 2>/dev/null || echo "Revalidate failed (non-fatal)"
  echo "ISR cache busted"
fi

# Wait for the server process
wait $SERVER_PID
