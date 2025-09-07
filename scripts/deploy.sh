#!/bin/bash

# Vercel Deployment Script
echo "🚀 Starting deployment process..."

# 1. Generate Prisma Client
echo "📦 Generating Prisma Client..."
npx prisma generate

# 2. Run database migrations
echo "🗄️ Running database migrations..."
npx prisma migrate deploy

# 3. Build the application
echo "🔨 Building application..."
npm run build

echo "✅ Deployment process completed!"
