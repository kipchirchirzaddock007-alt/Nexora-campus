# 🚀 Nexora Campus Production Deployment Checklist

## ✅ PRE-DEPLOYMENT CHECKLIST

### 1. Environment Variables
- [ ] Copy `.env.example` to `.env.local` (frontend)
- [ ] Copy `backend/.env.example` to `backend/.env` (backend)
- [ ] Set `NEXT_PUBLIC_API_URL` to your backend URL
- [ ] Set `MONGODB_URI` to MongoDB Atlas connection string
- [ ] Generate secure `JWT_SECRET` (use: `openssl rand -base64 32`)
- [ ] Set `CORS_ORIGINS` to your frontend domain
- [ ] Set `FRONTEND_URL` to your frontend domain

### 2. Database Setup (MongoDB Atlas)
- [ ] Create MongoDB Atlas account
- [ ] Create free cluster (M0 Sandbox)
- [ ] Create database user with read/write permissions
- [ ] Get connection string (include credentials)
- [ ] Configure IP access (0.0.0.0/0 for development, restrict later)
- [ ] Test connection locally

### 3. Frontend Deployment (Vercel)
- [ ] Create Vercel account
- [ ] Connect GitHub repository
- [ ] Set environment variable: `NEXT_PUBLIC_API_URL=https://your-backend-url.com`
- [ ] Enable automatic deployments from `main` branch
- [ ] Configure custom domain (optional)
- [ ] Test deployment

### 4. Backend Deployment (Render/Railway)
- [ ] Create Render or Railway account
- [ ] Connect GitHub repository
- [ ] Set build command: `npm run build`
- [ ] Set start command: `npm run start`
- [ ] Configure all environment variables from `backend/.env`
- [ ] Enable automatic deployments from `main` branch
- [ ] Test API endpoints

### 5. Security Configuration
- [ ] Use HTTPS everywhere (Vercel/Render provide this)
- [ ] Configure CORS properly (only allow your frontend domain)
- [ ] Set strong JWT secrets
- [ ] Enable MongoDB Atlas IP restrictions
- [ ] Enable 2FA on all accounts
- [ ] Use environment variables (never hardcode secrets)

### 6. Production Testing
- [ ] Test user registration/login
- [ ] Test marketplace browsing
- [ ] Test item creation with image upload
- [ ] Test real-time notifications
- [ ] Test responsive design on mobile
- [ ] Test all major user flows

### 7. Monitoring & Maintenance
- [ ] Set up error tracking (Sentry, LogRocket)
- [ ] Configure uptime monitoring
- [ ] Set up log aggregation
- [ ] Plan backup strategy for MongoDB
- [ ] Set up alerts for deployment failures

## 🔧 PRODUCTION URLS (After Deployment)

### Frontend
- **Production URL**: `https://your-app.vercel.app`
- **Custom Domain**: `https://nexoracampus.com` (optional)

### Backend
- **API Base URL**: `https://your-api.onrender.com` or `https://your-project.railway.app`
- **Health Check**: `https://your-api.com/health`
- **Test Endpoint**: `https://your-api.com/test`

### Database
- **MongoDB Atlas**: `https://cloud.mongodb.com`
- **Connection String**: Configured in backend environment

## 📊 DEPLOYMENT ARCHITECTURE

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Vercel        │    │   Render/       │    │   MongoDB       │
│   Frontend      │◄──►│   Railway       │◄──►│   Atlas         │
│   (Next.js)     │    │   Backend       │    │   Database      │
│                 │    │   (Express)     │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
                    ┌─────────────────┐
                    │   GitHub        │
                    │   Repository    │
                    │   (Auto-deploy) │
                    └─────────────────┘
```

## 🚀 DEPLOYMENT COMMANDS

### Local Testing
```bash
# Test builds locally
npm run build                    # Frontend
cd backend && npm run build     # Backend

# Run locally
npm run dev                     # Frontend (port 3000)
cd backend && npm run dev       # Backend (port 4000)
```

### Production Deployment
```bash
# Run deployment script
./deploy.sh

# Or deploy manually:
# 1. Push to main branch
# 2. Vercel auto-deploys frontend
# 3. Render/Railway auto-deploys backend
```

## 🔍 TROUBLESHOOTING

### Common Issues

**CORS Errors:**
- Check `CORS_ORIGINS` matches your frontend domain exactly
- Include protocol (https://)

**Upload Issues:**
- Verify backend `/api/uploads/multiple` endpoint
- Check `uploads/` directory permissions
- Confirm Multer configuration

**Database Connection:**
- Verify MongoDB Atlas connection string
- Check IP access settings
- Confirm database user credentials

**Real-time Features:**
- Ensure Socket.IO connection to backend
- Check browser network tab for WebSocket errors

### Logs & Monitoring
- **Frontend**: Vercel dashboard → Functions/Logs
- **Backend**: Render/Railway dashboard → Logs
- **Database**: MongoDB Atlas → Operations → Profiler

## 🎯 SUCCESS CRITERIA

- [ ] Frontend loads without errors
- [ ] Authentication works (register/login)
- [ ] Marketplace displays products
- [ ] Image uploads work
- [ ] Real-time notifications work
- [ ] Mobile responsive design
- [ ] All major features functional
- [ ] No console errors in production
- [ ] Fast loading times (< 3 seconds)

## 📈 NEXT STEPS AFTER DEPLOYMENT

1. **Domain Setup**: Configure custom domain
2. **SSL Certificate**: Ensure HTTPS everywhere
3. **SEO Optimization**: Add meta tags, sitemap
4. **Performance**: Enable caching, CDN
5. **Analytics**: Add Google Analytics, user tracking
6. **Error Monitoring**: Set up Sentry or similar
7. **Backup Strategy**: Configure MongoDB backups
8. **Scaling**: Monitor usage and scale as needed

---

## 🎉 DEPLOYMENT COMPLETE!

Your Nexora Campus platform is now live with:
- ✅ AI-powered university operating system
- ✅ Real-time marketplace with notifications
- ✅ Automatic continuous deployment
- ✅ Production-ready architecture
- ✅ Mobile-responsive design
- ✅ Secure authentication & data handling

**Live URLs:**
- Frontend: [Your Vercel URL]
- Backend: [Your Render/Railway URL]
- Health Check: [Your API URL]/health

Welcome to production! 🚀