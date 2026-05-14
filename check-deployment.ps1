# Nexora Campus - Quick Deployment Setup (PowerShell)
# This script helps prepare your environment for deployment

Write-Host "🚀 Nexora Campus Deployment Preparation" -ForegroundColor Cyan
Write-Host "=======================================" -ForegroundColor Cyan

# Check if we're in the right directory
if (!(Test-Path "package.json") -or !(Test-Path "backend")) {
    Write-Host "❌ Please run this script from the nexora-campus root directory" -ForegroundColor Red
    exit 1
}

Write-Host "ℹ️  Checking builds..." -ForegroundColor Blue

# Build frontend
try {
    $null = npm run build 2>$null
    Write-Host "✅ Frontend build successful" -ForegroundColor Green
} catch {
    Write-Host "❌ Frontend build failed" -ForegroundColor Red
    exit 1
}

# Build backend
Set-Location backend
try {
    $null = npm run build 2>$null
    Write-Host "✅ Backend build successful" -ForegroundColor Green
} catch {
    Write-Host "❌ Backend build failed" -ForegroundColor Red
    Set-Location ..
    exit 1
}
Set-Location ..

Write-Host "ℹ️  Checking environment files..." -ForegroundColor Blue

# Check frontend env
if (Test-Path ".env.local") {
    Write-Host "✅ Frontend .env.local exists" -ForegroundColor Green
} else {
    Write-Host "⚠️  Frontend .env.local missing - copy from .env.example" -ForegroundColor Yellow
}

# Check backend env
if (Test-Path "backend/.env") {
    Write-Host "✅ Backend .env exists" -ForegroundColor Green
} else {
    Write-Host "⚠️  Backend .env missing - copy from backend/.env.example" -ForegroundColor Yellow
}

Write-Host "✅ Pre-deployment checks complete!" -ForegroundColor Green
Write-Host ""
Write-Host "ℹ️  Next steps:" -ForegroundColor Blue
Write-Host "1. Set up MongoDB Atlas database"
Write-Host "2. Deploy backend to Render"
Write-Host "3. Deploy frontend to Vercel"
Write-Host "4. Update environment variables with live URLs"
Write-Host ""
Write-Host "ℹ️  See DEPLOYMENT_GUIDE.md for detailed instructions" -ForegroundColor Blue