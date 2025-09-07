# Vercel Deployment Checklist

## ✅ Prerequisites
- [ ] Vercel account created
- [ ] GitHub repository connected to Vercel
- [ ] PostgreSQL database set up (Vercel Postgres or external)

## 🔧 Environment Variables Setup
Add these to Vercel Dashboard > Project Settings > Environment Variables:

### Database
- `DATABASE_URL` - PostgreSQL connection string

### Authentication
- `NEXTAUTH_SECRET` - Random secret key (use: openssl rand -base64 32)
- `NEXTAUTH_URL` - Your production URL

### OAuth Providers
- `GOOGLE_CLIENT_ID` - From Google Cloud Console
- `GOOGLE_CLIENT_SECRET` - From Google Cloud Console
- `FACEBOOK_CLIENT_ID` - From Facebook Developers
- `FACEBOOK_CLIENT_SECRET` - From Facebook Developers

### BiletDukkani API
- `BILETDUKKANI_CLIENT_ID` - agent.web
- `BILETDUKKANI_CLIENT_SECRET` - secret
- `BILETDUKKANI_USERNAME` - test-api.biletdukkani@roofstacks.com
- `BILETDUKKANI_PASSWORD` - TestApi4123
- `BILETDUKKANI_BASE_URL` - https://api.biletdukkani.com
- `BILETDUKKANI_TOKEN` - Your API token

### Email Service
- `SMTP_HOST` - smtp.gmail.com
- `SMTP_PORT` - 587
- `SMTP_USER` - your-email@gmail.com
- `SMTP_PASS` - your-app-password

### Public Variables
- `NEXT_PUBLIC_SITE_URL` - https://your-app.vercel.app
- `NEXT_PUBLIC_FLIGHT_API_KEY` - Your flight API key

## 🚀 Deployment Steps

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Prepare for Vercel deployment"
   git push origin main
   ```

2. **Deploy on Vercel**
   - Go to Vercel Dashboard
   - Import your GitHub repository
   - Configure environment variables
   - Deploy

3. **Database Migration**
   After deployment, run:
   ```bash
   npx prisma migrate deploy
   ```

## 🔍 Post-Deployment Checklist
- [ ] Database migrations applied
- [ ] Environment variables working
- [ ] Authentication working
- [ ] API endpoints responding
- [ ] Database connections stable

## 🐛 Common Issues
- **Build fails**: Check environment variables
- **Database connection**: Verify DATABASE_URL format
- **Authentication**: Check NEXTAUTH_SECRET and URL
- **API errors**: Verify BiletDukkani credentials
