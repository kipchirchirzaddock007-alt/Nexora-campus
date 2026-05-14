#!/bin/bash

# Nexora Campus - Quick Deployment Setup
# This script helps prepare your environment for deployment

set -e

echo "🚀 Nexora Campus Deployment Preparation"
echo "======================================="

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m'

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Check if we're in the right directory
if [ ! -f "package.json" ] || [ ! -d "backend" ]; then
    print_error "Please run this script from the nexora-campus root directory"
    exit 1
fi

print_info "Checking builds..."

# Build frontend
if npm run build > /dev/null 2>&1; then
    print_success "Frontend build successful"
else
    print_error "Frontend build failed"
    exit 1
fi

# Build backend
cd backend
if npm run build > /dev/null 2>&1; then
    print_success "Backend build successful"
    cd ..
else
    print_error "Backend build failed"
    cd ..
    exit 1
fi

print_info "Checking environment files..."

# Check frontend env
if [ -f ".env.local" ]; then
    print_success "Frontend .env.local exists"
else
    print_warning "Frontend .env.local missing - copy from .env.example"
fi

# Check backend env
if [ -f "backend/.env" ]; then
    print_success "Backend .env exists"
else
    print_warning "Backend .env missing - copy from backend/.env.example"
fi

print_success "Pre-deployment checks complete!"
echo ""
print_info "Next steps:"
echo "1. Set up MongoDB Atlas database"
echo "2. Deploy backend to Render"
echo "3. Deploy frontend to Vercel"
echo "4. Update environment variables with live URLs"
echo ""
print_info "See DEPLOYMENT_GUIDE.md for detailed instructions"