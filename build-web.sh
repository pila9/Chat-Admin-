#!/bin/bash

deploy_dir="/home/wwwroot/game-upay/site-admin-web/web/"
backup_dir="/home/wwwroot/game-upay/site-admin-web/backup_$(date +%Y%m%d_%H%M%S)"

echo "📦     Installing dependencies..."
if ! command -v npm >/dev/null 2>&1; then
  echo "❌     npm is not installed or not available, please install Node.js first"
  exit 1
fi

npm install || { echo "❌     Installation failed"; exit 1; }

echo "🛠️      Starting build..."
npm run build:prod || { echo "❌     Build failed"; exit 1; }

echo "✅     Build completed, output directory: dist/"

if [ ! -d "$deploy_dir" ]; then
  echo "⚠️    Deployment directory does not exist, creating: $deploy_dir"
  sudo mkdir -p "$deploy_dir" || { echo "❌     Failed to create directory"; exit 1; }
else
  if [ "$(ls -A "$deploy_dir")" ]; then
    echo "📦     Directory $deploy_dir is not empty"

    echo "📁     Backing up existing files to $backup_dir"
    sudo cp -r "$deploy_dir" "$backup_dir" || { echo "❌     Backup failed"; exit 1; }

    echo "🧹     Clearing directory..."
    sudo rm -rf "$deploy_dir"/* || { echo "❌     Failed to clear directory"; exit 1; }
  fi
fi

sudo cp -rf dist/* "$deploy_dir" || { echo "❌     Copying files failed"; exit 1; }
sudo rm -rf dist

echo "✅     Deployment completed, files copied to $deploy_dir"
echo "🗂️     Backup created at: $backup_dir"
