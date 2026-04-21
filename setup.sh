#!/bin/bash
# RAPIDO Complete Setup Script
# Installs and initializes all services

set -e

echo "🚀 RAPIDO - Complete App Setup"
echo "================================"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Node.js
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js not installed. Please install Node.js first.${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Node.js found: $(node -v)${NC}"

# Check if services are running
echo ""
echo "📦 Installing dependencies for all services..."

# Backend
echo -e "${YELLOW}Setting up Backend...${NC}"
cd backend
npm install
echo -e "${GREEN}✓ Backend dependencies installed${NC}"

# Check PostgreSQL
if ! command -v psql &> /dev/null; then
    echo -e "${RED}⚠ PostgreSQL not found. Install from: https://www.postgresql.org/download/${NC}"
    echo "  Skip database setup? (y/n)"
    read skip_db
    if [ "$skip_db" != "y" ]; then
        exit 1
    fi
else
    echo -e "${GREEN}✓ PostgreSQL found${NC}"
    
    # Create database if not exists
    if ! psql -U postgres -tc "SELECT 1 FROM pg_database WHERE datname = 'rapido'" | grep -q 1; then
        createdb rapido
        echo -e "${GREEN}✓ Database 'rapido' created${NC}"
    else
        echo -e "${GREEN}✓ Database 'rapido' already exists${NC}"
    fi
    
    # Run migrations
    echo "Running database migrations..."
    npm run migrate 2>/dev/null || echo -e "${YELLOW}⚠ Migration script requires Node.js ESM setup${NC}"
fi

# Passenger App
cd ../passenger-app
echo -e "${YELLOW}Setting up Passenger App...${NC}"
npm install
echo -e "${GREEN}✓ Passenger App dependencies installed${NC}"

# Captain App
cd ../captain-app
echo -e "${YELLOW}Setting up Captain App...${NC}"
npm install
echo -e "${GREEN}✓ Captain App dependencies installed${NC}"

# Admin Dashboard
cd ../admin-dashboard
echo -e "${YELLOW}Setting up Admin Dashboard...${NC}"
npm install
echo -e "${GREEN}✓ Admin Dashboard dependencies installed${NC}"

cd ..

# Summary
echo ""
echo "================================"
echo -e "${GREEN}✅ Setup Complete!${NC}"
echo "================================"
echo ""
echo "📚 Next Steps:"
echo ""
echo "1️⃣  Backend:"
echo "   cd backend"
echo "   # Update .env with your credentials"
echo "   npm run dev"
echo ""
echo "2️⃣  Passenger App:"
echo "   cd passenger-app"
echo "   npm start"
echo ""
echo "3️⃣  Captain App:"
echo "   cd captain-app"
echo "   npm start"
echo ""
echo "4️⃣  Admin Dashboard:"
echo "   cd admin-dashboard"
echo "   npm start"
echo ""
echo "📖 Full setup guide: See README.md"
echo ""
