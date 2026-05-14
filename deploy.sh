#!/bin/bash

# Nexora Campus Production Deployment Script
# This script helps set up production deployment for both frontend and backend

set -e

echo "🚀 Nexora Campus Production Deployment Setup"
echo "=============================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if required tools are installed
check_dependencies() {
    print_status "Checking dependencies..."

    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js 20+ first."
        exit 1
    fi

    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed. Please install npm first."
        exit 1
    fi

    print_success "Dependencies check passed"
}

# Setup environment variables
setup_env() {
    print_status "Setting up environment variables..."

    # Frontend .env.local
    if [ ! -f ".env.local" ]; then
        cp .env.example .env.local
        print_warning "Created .env.local from .env.example"
        print_warning "Please update NEXT_PUBLIC_API_URL with your backend URL"
    else
        print_success ".env.local already exists"
    fi

    # Backend .env
    if [ ! -d "backend" ]; then
        print_error "Backend directory not found"
        exit 1
    fi

    cd backend
    if [ ! -f ".env" ]; then
        cp .env.example .env
        print_warning "Created backend/.env from backend/.env.example"
        print_warning "Please update the following variables:"
        echo "  - MONGODB_URI (MongoDB Atlas connection string)"
        echo "  - JWT_SECRET (secure random string)"
        echo "  - CORS_ORIGINS (your frontend domain)"
        echo "  - FRONTEND_URL (your frontend domain)"
    else
        print_success "backend/.env already exists"
    fi
    cd ..
}

# Build and test locally
build_and_test() {
    print_status "Building and testing locally..."

    # Install dependencies
    print_status "Installing frontend dependencies..."
    npm ci

    print_status "Installing backend dependencies..."
    cd backend && npm ci && cd ..

    # Build frontend
    print_status "Building frontend..."
    if npm run build; then
        print_success "Frontend build successful"
    else
        print_error "Frontend build failed"
        exit 1
    fi

    # Build backend
    print_status "Building backend..."
    cd backend
    if npm run build; then
        print_success "Backend build successful"
        cd ..
    else
        print_error "Backend build failed"
        cd ..
        exit 1
    fi
}

# Generate deployment summary
generate_summary() {
    print_success "Deployment preparation complete!"
    echo ""
    echo "📋 NEXT STEPS:"
    echo "=============="
    echo ""
    echo "1. 🌐 FRONTEND DEPLOYMENT (Vercel):"
    echo "   - Go to https://vercel.com"
    echo "   - Connect your GitHub repository"
    echo "   - Set environment variable: NEXT_PUBLIC_API_URL=https://your-backend-url.com"
    echo "   - Deploy automatically on push to main branch"
    echo ""
    echo "2. 🔧 BACKEND DEPLOYMENT (Render/Railway):"
    echo "   - Go to https://render.com or https://railway.app"
    echo "   - Connect your GitHub repository"
    echo "   - Set build command: npm run build"
    echo "   - Set start command: npm run start"
    echo "   - Configure environment variables from backend/.env"
    echo ""
    echo "3. 🗄️ DATABASE SETUP (MongoDB Atlas):"
    echo "   - Go to https://cloud.mongodb.com"
    echo "   - Create free cluster"
    echo "   - Create database user"
    echo "   - Get connection string and update MONGODB_URI"
    echo ""
    echo "4. 🔐 SECURITY CHECKLIST:"
    echo "   - Generate strong JWT_SECRET: openssl rand -base64 32"
    echo "   - Set CORS_ORIGINS to your frontend domain only"
    echo "   - Configure MongoDB Atlas IP restrictions"
    echo "   - Enable 2FA on all accounts"
    echo ""
    echo "5. ✅ PRODUCTION TESTING:"
    echo "   - Test authentication flow"
    echo "   - Test marketplace features"
    echo "   - Test real-time notifications"
    echo "   - Verify file uploads work"
    echo ""
    echo "6. 📊 MONITORING:"
    echo "   - Check Vercel deployment status"
    echo "   - Monitor Render/Railway logs"
    echo "   - Check MongoDB Atlas dashboard"
    echo "   - Test health endpoint: https://your-api.com/health"
    echo ""
    print_success "Happy deploying! 🎉"
}

# Main execution
main() {
    check_dependencies
    setup_env
    build_and_test
    generate_summary
}

# Run main function
main "$@"