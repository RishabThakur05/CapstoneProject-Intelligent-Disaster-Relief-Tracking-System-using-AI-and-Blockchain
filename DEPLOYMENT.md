# Deployment Guide

## Production Deployment Options

### Option 1: Railway (Recommended for Backend)

#### Backend Deployment on Railway

1. **Create Railway Account**
   - Go to https://railway.app
   - Sign up with GitHub

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Connect your repository
   - Select the repository

3. **Configure Backend Service**
   - Railway will auto-detect Node.js
   - Set root directory: `backend`
   - Add environment variables:
     ```
     MONGODB_URI=your_mongodb_atlas_uri
     JWT_SECRET=your_super_secret_key
     JWT_EXPIRE=7d
     NODE_ENV=production
     PORT=5000
     ```

4. **Deploy**
   - Railway will automatically deploy
   - Get your backend URL (e.g., `https://your-app.railway.app`)

---

### Option 2: Vercel (Recommended for Frontend)

#### Frontend Deployment on Vercel

1. **Create Vercel Account**
   - Go to https://vercel.com
   - Sign up with GitHub

2. **Import Project**
   - Click "New Project"
   - Import your GitHub repository
   - Select the repository

3. **Configure Build Settings**
   - Framework Preset: Create React App
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `build`

4. **Environment Variables**
   ```
   REACT_APP_API_URL=https://your-backend.railway.app/api
   ```

5. **Deploy**
   - Click "Deploy"
   - Get your frontend URL (e.g., `https://your-app.vercel.app`)

---

### Option 3: MongoDB Atlas (Database)

#### Setup MongoDB Atlas

1. **Create Account**
   - Go to https://www.mongodb.com/cloud/atlas
   - Sign up for free tier

2. **Create Cluster**
   - Click "Build a Database"
   - Choose "Free" tier (M0)
   - Select region closest to your users
   - Click "Create Cluster"

3. **Configure Access**
   - Database Access:
     - Create database user
     - Username: `disaster_admin`
     - Password: Generate secure password
     - Role: Read and write to any database
   
   - Network Access:
     - Click "Add IP Address"
     - Select "Allow Access from Anywhere" (0.0.0.0/0)
     - Or add specific IPs

4. **Get Connection String**
   - Click "Connect"
   - Choose "Connect your application"
   - Copy connection string
   - Replace `<password>` with your password
   - Example: `mongodb+srv://disaster_admin:password@cluster0.xxxxx.mongodb.net/disaster-relief?retryWrites=true&w=majority`

5. **Update Backend .env**
   ```
   MONGODB_URI=your_connection_string_here
   ```

---

### Option 4: Heroku (Alternative)

#### Backend on Heroku

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Login**
   ```bash
   heroku login
   ```

3. **Create App**
   ```bash
   cd backend
   heroku create your-app-name
   ```

4. **Set Environment Variables**
   ```bash
   heroku config:set MONGODB_URI=your_mongodb_uri
   heroku config:set JWT_SECRET=your_secret
   heroku config:set NODE_ENV=production
   ```

5. **Deploy**
   ```bash
   git push heroku main
   ```

---

### Option 5: Netlify (Alternative for Frontend)

#### Frontend on Netlify

1. **Create Account**
   - Go to https://www.netlify.com
   - Sign up with GitHub

2. **New Site from Git**
   - Click "New site from Git"
   - Choose GitHub
   - Select repository

3. **Build Settings**
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `frontend/build`

4. **Environment Variables**
   - Go to Site settings > Build & deploy > Environment
   - Add: `REACT_APP_API_URL=https://your-backend-url.com/api`

5. **Deploy**
   - Netlify will auto-deploy on every push

---

## Production Checklist

### Backend

- [ ] Environment variables set correctly
- [ ] MongoDB Atlas connection working
- [ ] CORS configured for production domain
- [ ] JWT_SECRET is strong and unique
- [ ] Error handling in place
- [ ] Logging configured
- [ ] Rate limiting added (optional)
- [ ] HTTPS enabled

### Frontend

- [ ] API URL points to production backend
- [ ] Build completes without errors
- [ ] No console errors in production
- [ ] Environment variables set
- [ ] Assets optimized
- [ ] Service worker configured (optional)
- [ ] Analytics added (optional)

### Database

- [ ] MongoDB Atlas cluster created
- [ ] Database user created
- [ ] Network access configured
- [ ] Backup enabled
- [ ] Indexes created for performance

---

## Environment Variables Summary

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/disaster-relief
JWT_SECRET=your_super_secret_jwt_key_min_32_chars
JWT_EXPIRE=7d
NODE_ENV=production
CORS_ORIGIN=https://your-frontend-domain.com
```

### Frontend (.env)
```env
REACT_APP_API_URL=https://your-backend-domain.com/api
```

---

## Post-Deployment Testing

### 1. Test Backend API
```bash
curl https://your-backend.railway.app/api/health
```
Expected: `{"status":"OK","message":"Server is running"}`

### 2. Test Frontend
- Open `https://your-frontend.vercel.app`
- Check console for errors
- Test login functionality
- Create a package
- Verify API calls work

### 3. Test Database Connection
- Login to MongoDB Atlas
- Check Collections
- Verify data is being saved

---

## Monitoring & Maintenance

### Backend Monitoring
- Railway Dashboard: View logs and metrics
- MongoDB Atlas: Monitor database performance
- Set up alerts for errors

### Frontend Monitoring
- Vercel Analytics: Track page views
- Browser console: Check for errors
- Google Analytics (optional)

### Regular Maintenance
- Update dependencies monthly
- Review and rotate JWT secrets
- Monitor database size
- Check for security updates
- Review error logs

---

## Scaling Considerations

### When to Scale

**Backend**:
- Response time > 2 seconds
- CPU usage > 80%
- Memory usage > 80%
- More than 1000 concurrent users

**Database**:
- Storage > 80% of limit
- Slow query performance
- High connection count

**Frontend**:
- Page load time > 3 seconds
- High bounce rate

### How to Scale

**Backend**:
1. Upgrade Railway plan
2. Add more instances
3. Implement caching (Redis)
4. Use CDN for static assets
5. Optimize database queries

**Database**:
1. Upgrade MongoDB Atlas tier
2. Add read replicas
3. Implement sharding
4. Optimize indexes
5. Archive old data

**Frontend**:
1. Enable CDN
2. Implement code splitting
3. Lazy load components
4. Optimize images
5. Use service workers

---

## Troubleshooting

### Common Issues

**1. CORS Error**
```javascript
// backend/server.js
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true
}));
```

**2. MongoDB Connection Timeout**
- Check IP whitelist in Atlas
- Verify connection string
- Check network connectivity

**3. JWT Token Issues**
- Ensure JWT_SECRET is same across deployments
- Check token expiration
- Verify Authorization header format

**4. Build Failures**
- Check Node.js version compatibility
- Verify all dependencies installed
- Check for syntax errors
- Review build logs

**5. 404 on Frontend Routes**
- Add `_redirects` file in public folder:
  ```
  /*    /index.html   200
  ```

---

## Security Best Practices

### Production Security

1. **Environment Variables**
   - Never commit .env files
   - Use strong, unique secrets
   - Rotate secrets regularly

2. **HTTPS**
   - Always use HTTPS in production
   - Railway and Vercel provide this automatically

3. **Rate Limiting**
   ```javascript
   const rateLimit = require('express-rate-limit');
   
   const limiter = rateLimit({
     windowMs: 15 * 60 * 1000, // 15 minutes
     max: 100 // limit each IP to 100 requests per windowMs
   });
   
   app.use('/api/', limiter);
   ```

4. **Helmet.js**
   ```javascript
   const helmet = require('helmet');
   app.use(helmet());
   ```

5. **Input Validation**
   - Validate all user inputs
   - Sanitize data before database operations
   - Use Mongoose schema validation

6. **Database Security**
   - Use strong passwords
   - Limit IP access
   - Enable encryption at rest
   - Regular backups

---

## Backup Strategy

### Database Backups

**MongoDB Atlas**:
- Automatic backups enabled by default
- Point-in-time recovery available
- Manual backup: Export collections

**Manual Backup**:
```bash
mongodump --uri="mongodb+srv://user:pass@cluster.mongodb.net/disaster-relief" --out=./backup
```

**Restore**:
```bash
mongorestore --uri="mongodb+srv://user:pass@cluster.mongodb.net/disaster-relief" ./backup
```

---

## Cost Estimation

### Free Tier Limits

**Railway**:
- $5 free credit per month
- Enough for small projects
- Upgrade: $5-20/month

**Vercel**:
- 100GB bandwidth/month
- Unlimited deployments
- Free for personal projects

**MongoDB Atlas**:
- 512MB storage
- Shared RAM
- Free forever
- Upgrade: $9/month for 2GB

**Total**: $0-30/month depending on usage

---

## CI/CD Pipeline (Optional)

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '16'
    
    - name: Install dependencies
      run: |
        cd backend && npm install
        cd ../frontend && npm install
    
    - name: Run tests
      run: |
        cd backend && npm test
        cd ../frontend && npm test
    
    - name: Deploy to Railway
      run: railway up
      env:
        RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}
```

---

## Support & Resources

- Railway Docs: https://docs.railway.app
- Vercel Docs: https://vercel.com/docs
- MongoDB Atlas Docs: https://docs.atlas.mongodb.com
- MERN Stack Guide: https://www.mongodb.com/mern-stack
