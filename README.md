# Nexora Campus

Nexora Campus is a modern AI-powered university operating system built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, Lucide React icons, and Express.js backend with MongoDB.

## What’s included

- Branded landing page with hero, features, AI showcase, testimonials, and footer
- Fully responsive and mobile-first navigation with a dark/light mode toggle
- Student dashboard layout with stats, classes, assignments, announcements, and AI assistant panels
- Authentication UI pages: Sign In, Sign Up, and Forgot Password
- Marketplace for buying/selling campus items with real-time notifications
- Reusable component system and clean TypeScript architecture
- Express.js backend with MongoDB, JWT auth, and Socket.IO for real-time features

## Getting Started

Copy the example environment file and set your Supabase values:

```bash
cp .env.example .env.local
```

Install dependencies:

```bash
npm install
cd backend && npm install
```

Run the development servers:

```bash
# Frontend (port 3000)
npm run dev

# Backend (port 4000)
cd backend && npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Available Scripts

- `npm run dev` — start the frontend development server from the project root
- `npm run build` — build the frontend project for production
- `npm start` — run the production build locally
- `npm run lint` — run the linter

## Backend Scripts

```bash
cd backend
npm run dev    # Development server with hot reload
npm run build  # Build for production
npm run start  # Run production build
```

## Project Pages

- `/` — landing page
- `/dashboard` — student dashboard layout
- `/sign-in` — authentication sign in page
- `/sign-up` — new user sign up page
- `/forgot-password` — password recovery page
- `/marketplace` — campus marketplace
- `/marketplace/sell` — sell items page
- `/ai-assistant` — AI study assistant

## API Endpoints

### Authentication
- `POST /api/auth/signup`
- `POST /api/auth/signin`
- `POST /api/auth/forgot-password`

### Marketplace
- `GET /api/products` — get all products
- `POST /api/products` — create product
- `GET /api/products/:id` — get product by ID
- `POST /api/uploads/multiple` — upload images

### Real-time Features
- Socket.IO connections for live notifications
- Contact seller notifications
- Message notifications

## Production Deployment

This repository is now prepared for production deployment with Vercel for the frontend and Render/Railway for the backend.

### 1. Environment Setup

#### Frontend (.env.local)
```bash
NEXT_PUBLIC_API_URL=https://your-backend-url.com
```

#### Backend (.env)
```bash
PORT=4000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/nexora-campus
JWT_SECRET=your-super-secure-jwt-secret-here
CORS_ORIGINS=https://your-frontend-domain.com
FRONTEND_URL=https://your-frontend-domain.com
```

### 2. MongoDB Atlas Setup

1. Create account at [MongoDB Atlas](https://cloud.mongodb.com)
2. Create a new cluster (free tier available)
3. Create database user with read/write permissions
4. Get connection string and update `MONGODB_URI`
5. Configure IP access (0.0.0.0/0 for development, restrict for production)

### 3. Frontend Deployment (Vercel)

1. Connect your GitHub repository to Vercel
2. Set environment variable: `NEXT_PUBLIC_API_URL=https://your-backend-url.com`
3. Deploy automatically on every push to main branch
4. Your frontend will be available at `https://your-app.vercel.app`

### 4. Backend Deployment (Render)

1. Create account at [Render](https://render.com)
2. Create new "Web Service" from your GitHub repo
3. Set build command: `npm run build`
4. Set start command: `npm run start`
5. Set environment variables (see Backend section above)
6. Deploy automatically on every push to main branch
7. Your backend will be available at `https://your-api.onrender.com`

### 5. Alternative Backend Deployment (Railway)

1. Create account at [Railway](https://railway.app)
2. Connect your GitHub repository
3. Set build command: `npm run build`
4. Set start command: `npm run start`
5. Configure environment variables
6. Deploy automatically on every push

### 6. Production Configuration

- Use a strong `JWT_SECRET` (generate with `openssl rand -base64 32`)
- Configure `CORS_ORIGINS` to your frontend domain only
- Set `NODE_ENV=production` in backend deployment
- Enable MongoDB Atlas IP restrictions for security
- Monitor logs through your deployment platform

### 7. Automatic Deployments

- Frontend: Vercel auto-deploys on every push to `main` branch
- Backend: Render/Railway auto-deploys on every push to `main` branch
- CI: GitHub Actions runs builds on every push/PR via `.github/workflows/ci.yml`

### 8. Health Checks

- Frontend: Check Vercel deployment status
- Backend: Visit `https://your-api.onrender.com/health` for health status
- Database: Monitor MongoDB Atlas dashboard

## Development Workflow

1. Create feature branch: `git checkout -b feature/your-feature`
2. Make changes and test locally
3. Commit changes: `git commit -m "Add your feature"`
4. Push to GitHub: `git push origin feature/your-feature`
5. Create Pull Request
6. Merge to `main` → automatic deployment to production

## Troubleshooting

### Common Issues

**Upload not working:**
- Check backend `/api/uploads/multiple` endpoint
- Verify `uploads/` directory exists
- Check file permissions

**CORS errors:**
- Verify `CORS_ORIGINS` matches your frontend domain
- Include protocol (https://)

**Database connection:**
- Check MongoDB Atlas connection string
- Verify IP access settings
- Check database user credentials

**Real-time features:**
- Ensure Socket.IO connection to backend
- Check browser console for connection errors

## Next Steps

- Connect Supabase Auth and Database workflows
- Add REST API routes for real authentication
- Expand dashboard widgets with real campus data
- Add mobile onboarding and community features
- Implement payment processing for marketplace
- Add email notifications and SMS alerts

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend**: Express.js, TypeScript, MongoDB, Socket.IO
- **Database**: MongoDB Atlas
- **Deployment**: Vercel (frontend), Render/Railway (backend)
- **Real-time**: Socket.IO for notifications
- **File Upload**: Multer with local storage
- **Authentication**: JWT tokens
- **Styling**: Tailwind CSS with custom components
