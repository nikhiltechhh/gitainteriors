#!/usr/bin/env bash
# Installs packages (first time only, needs internet) and starts the site.
set -e
cd "$(dirname "$0")"
npm install
echo "Starting Gita Interiors website at http://localhost:3000"
npm run dev
