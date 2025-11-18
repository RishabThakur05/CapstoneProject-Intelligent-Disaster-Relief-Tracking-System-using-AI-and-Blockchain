# Quick Start Guide

Get the Disaster Relief Tracking System running in 10 minutes!

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js (v14 or higher) - Check: `node --version`
- ✅ npm (v6 or higher) - Check: `npm --version`
- ✅ MongoDB installed and running - Check: `mongod --version`

## Installation Steps

### Step 1: Install Dependencies (2 minutes)

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Return to root
cd ..
```

Or use the quick command:
```bash
npm run install-all
```

### Step 2: Setup Environment Variables (1 minute)

**Backend:**
```bash
cd backend
copy .env.example .env    # Windows
cp .env.example .env      # Mac/Linux
```

Edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/disaster-relief
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_min_32_chars
JWT_EXPIRE=7d
NODE_ENV=development
```

**Frontend:**
```bash
cd frontend
copy .env.example .env    # Windows
cp .env.example .env      # Mac/Linux
```

Edit `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### Step 3: Start MongoDB (1 minute)

**Windows:**
- MongoDB should start automatically as a service
- Or run: `net start MongoDB`

**Mac:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongodb
```

Verify MongoDB is running:
```bash
mongosh
# or
mongo
```

### Step 4: Seed Database (1 minute)

```bash
cd backend
node scripts/seedData.js
```

You should see:
```
✅ Database seeded successfully!

Sample Login Credentials:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Admin:
  Email: admin@disaster.com
  Password: admin123
...
```

### Step 5: Start Backend Server (1 minute)

```bash
cd backend
npm run dev
```

You should see:
```
Server running on port 5000
MongoDB Connected: localhost
```

### Step 6: Start Frontend (1 minute)

Open a NEW terminal window:

```bash
cd frontend
npm start
```

Browser will automatically open at `http://localhost:3000`

---

## Quick Test (3 minutes)

### Test 1: Login as Admin
1. Click "Login" in navbar
2. Email: `admin@disaster.com`
3. Password: `admin123`
4. Click Login
5. ✅ Should redirect to Dashboard

### Test 2: View Regions
1. Click "Regions" in navbar
2. ✅ Should see 4 sample regions
3. Filter by "High Risk"
4. ✅ Should see 2 regions

### Test 3: Create Package (as NGO)
1. Logout
2. Login as NGO:
   - Email: `redcross@ngo.com`
   - Password: `ngo123`
3. Click "Dashboard"
4. Click "Create New Package"
5. Fill form:
   - Type: Food
   - Quantity: 100
   - Destination: Coastal District
6. Click Create
7. ✅ Package should appear in table

### Test 4: View Blockchain
1. Click on the package you just created
2. ✅ Should see blockchain ledger with Block 0
3. ✅ Hash and previousHash visible
4. ✅ Chain verification shows "✓ Chain Verified"

---

## Troubleshooting

### Issue: MongoDB Connection Error

**Error:** `MongooseServerSelectionError: connect ECONNREFUSED`

**Solution:**
```bash
# Check if MongoDB is running
# Windows:
net start MongoDB

# Mac:
brew services start mongodb-community

# Linux:
sudo systemctl start mongodb
```

### Issue: Port Already in Use

**Error:** `Port 5000 is already in use`

**Solution:**
```bash
# Find and kill process using port 5000
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:5000 | xargs kill -9
```

Or change port in `backend/.env`:
```env
PORT=5001
```

And update `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5001/api
```

### Issue: Module Not Found

**Error:** `Cannot find module 'express'`

**Solution:**
```bash
# Reinstall dependencies
cd backend
rm -rf node_modules package-lock.json
npm install

cd ../frontend
rm -rf node_modules package-lock.json
npm install
```

### Issue: CORS Error

**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution:**
1. Make sure backend is running
2. Check `backend/server.js` has:
```javascript
app.use(cors());
```
3. Restart backend server

### Issue: JWT Token Invalid

**Error:** `Not authorized, token failed`

**Solution:**
1. Clear browser localStorage:
   - Open browser console (F12)
   - Type: `localStorage.clear()`
   - Refresh page
2. Login again

---

## Development Commands

### Run Both Servers Simultaneously
```bash
# From root directory
npm run dev
```

### Backend Only
```bash
cd backend
npm run dev
```

### Frontend Only
```bash
cd frontend
npm start
```

### Seed Database
```bash
cd backend
node scripts/seedData.js
```

### Build for Production
```bash
cd frontend
npm run build
```

---

## Project URLs

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000/api
- **Health Check:** http://localhost:5000/api/health
- **MongoDB:** mongodb://localhost:27017

---

## Sample Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@disaster.com | admin123 |
| NGO | redcross@ngo.com | ngo123 |
| Government | gov@kerala.gov.in | gov123 |
| Volunteer | volunteer@relief.com | volunteer123 |

---

## Next Steps

1. ✅ **Explore Features:**
   - Create packages as NGO
   - Update status as Volunteer
   - Manage users as Admin
   - View public statistics

2. ✅ **Test AI Predictions:**
   - Go to Admin Dashboard
   - Use AI prediction for regions
   - See risk levels and resource needs

3. ✅ **Verify Blockchain:**
   - Create package
   - Update status multiple times
   - View complete blockchain ledger
   - Check chain verification

4. ✅ **Read Documentation:**
   - README.md - Project overview
   - FEATURES.md - Detailed features
   - VIVA_QUESTIONS.md - Prepare for viva
   - TESTING_GUIDE.md - Testing scenarios

---

## Common Tasks

### Reset Database
```bash
cd backend
node scripts/seedData.js
```

### View Database
```bash
# Using MongoDB Compass (GUI)
# Connect to: mongodb://localhost:27017

# Or using CLI
mongosh
use disaster-relief
db.users.find()
db.regions.find()
db.reliefpackages.find()
db.ledgerentries.find()
```

### Check Logs
```bash
# Backend logs in terminal where server is running
# Frontend logs in browser console (F12)
```

### Stop Servers
```bash
# Press Ctrl+C in each terminal
```

---

## Tips for Demo/Viva

1. **Before Demo:**
   - Restart MongoDB
   - Seed fresh data
   - Clear browser cache
   - Test all user roles
   - Prepare sample scenarios

2. **During Demo:**
   - Start with public view (no login)
   - Show statistics and transparency
   - Login as NGO, create package
   - Login as Volunteer, update status
   - Show blockchain ledger
   - Explain AI predictions
   - Show admin user management

3. **Key Points to Highlight:**
   - AI-powered risk assessment
   - Blockchain-style immutable tracking
   - Role-based access control
   - Real-time status updates
   - Complete transparency
   - Scalable architecture

---

## Getting Help

- Check README.md for detailed documentation
- Review VIVA_QUESTIONS.md for common questions
- See TESTING_GUIDE.md for testing scenarios
- Read FEATURES.md for feature explanations
- Check PROJECT_STRUCTURE.md for code organization

---

## Success Checklist

- [ ] MongoDB running
- [ ] Backend server running (port 5000)
- [ ] Frontend running (port 3000)
- [ ] Database seeded with sample data
- [ ] Can login as all 4 roles
- [ ] Can create packages
- [ ] Can update package status
- [ ] Blockchain ledger displays
- [ ] Public pages accessible
- [ ] No console errors

**If all checked, you're ready to go! 🚀**
