# Setup Guide - Disaster Relief Tracking System

## Quick Start Guide

### Step 1: Install MongoDB

#### Windows:
1. Download MongoDB Community Server from https://www.mongodb.com/try/download/community
2. Run the installer
3. MongoDB will start automatically as a service

#### Mac:
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### Linux:
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

### Step 2: Setup Backend

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create environment file
copy .env.example .env    # Windows
cp .env.example .env      # Mac/Linux

# Edit .env file with your settings
# Use any text editor to open .env

# Start the backend server
npm run dev
```

You should see:
```
Server running on port 5000
MongoDB Connected: localhost
```

### Step 3: Setup Frontend

Open a NEW terminal window:

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start the React app
npm start
```

Browser will automatically open at `http://localhost:3000`

## Testing the Application

### 1. Create Admin Account

1. Go to `http://localhost:3000/register`
2. Fill in:
   - Name: Admin User
   - Email: admin@test.com
   - Password: admin123
   - Role: Admin
   - Organization: System Admin
3. Click Register

### 2. Create a Region (Admin)

1. After login, go to Admin Dashboard
2. Click "Regions Overview" tab
3. You'll need to create regions via API or add a form

**Quick way using API:**

Open a new terminal and run:

```bash
curl -X POST http://localhost:5000/api/regions ^
  -H "Content-Type: application/json" ^
  -H "Authorization: Bearer YOUR_TOKEN_HERE" ^
  -d "{\"name\":\"Coastal District\",\"state\":\"Kerala\",\"country\":\"India\",\"coordinates\":{\"latitude\":10.8505,\"longitude\":76.2711},\"population\":50000,\"disasterType\":\"Flood\"}"
```

Replace `YOUR_TOKEN_HERE` with the token from localStorage (check browser console after login).

### 3. Run AI Prediction

```bash
curl -X POST http://localhost:5000/api/regions/predict ^
  -H "Content-Type: application/json" ^
  -H "Authorization: Bearer YOUR_TOKEN_HERE" ^
  -d "{\"regionId\":\"REGION_ID_HERE\",\"population\":50000,\"disasterType\":\"Flood\",\"pastDisasters\":2,\"weatherSeverity\":\"high\"}"
```

### 4. Create NGO Account

1. Logout from admin
2. Register new account:
   - Name: NGO Worker
   - Email: ngo@test.com
   - Password: ngo123
   - Role: NGO
   - Organization: Red Cross

### 5. Create Relief Package (NGO)

1. Login as NGO
2. Go to Dashboard
3. Click "Create New Package"
4. Fill in:
   - Type: Food
   - Quantity: 100
   - Destination: Select the region you created
5. Click Create

### 6. Create Volunteer Account

1. Logout
2. Register:
   - Name: Field Volunteer
   - Email: volunteer@test.com
   - Password: volunteer123
   - Role: Volunteer

### 7. Update Package Status (Volunteer)

1. Login as volunteer
2. Go to Volunteer Dashboard
3. Enter the Package ID (shown in NGO dashboard)
4. Update status to "In Transit"
5. Add location and notes
6. Submit

### 8. View Blockchain Ledger

1. Login as any user
2. Go to Dashboard
3. Click on any package
4. View the complete blockchain history
5. Notice the hash chain and verification status

## Common Issues & Solutions

### Issue: MongoDB Connection Error

**Error**: `MongooseServerSelectionError: connect ECONNREFUSED`

**Solution**:
- Make sure MongoDB is running
- Windows: Check Services (mongodb should be running)
- Mac/Linux: Run `brew services start mongodb-community` or `sudo systemctl start mongodb`

### Issue: Port Already in Use

**Error**: `Port 5000 is already in use`

**Solution**:
- Change PORT in backend/.env to 5001
- Update REACT_APP_API_URL in frontend/.env to http://localhost:5001/api

### Issue: CORS Error

**Error**: `Access to XMLHttpRequest blocked by CORS policy`

**Solution**:
- Make sure backend is running
- Check that cors is enabled in backend/server.js
- Clear browser cache

### Issue: JWT Token Invalid

**Error**: `Not authorized, token failed`

**Solution**:
- Logout and login again
- Clear localStorage in browser console: `localStorage.clear()`
- Make sure JWT_SECRET is set in backend/.env

## Development Tips

### View MongoDB Data

Install MongoDB Compass (GUI):
- Download from https://www.mongodb.com/try/download/compass
- Connect to `mongodb://localhost:27017`
- Browse collections: users, regions, reliefpackages, ledgerentries

### API Testing with Postman

1. Download Postman
2. Import this collection:

```json
{
  "info": { "name": "Disaster Relief API" },
  "item": [
    {
      "name": "Register",
      "request": {
        "method": "POST",
        "url": "http://localhost:5000/api/auth/register",
        "body": {
          "mode": "raw",
          "raw": "{\"name\":\"Test\",\"email\":\"test@test.com\",\"password\":\"test123\",\"role\":\"NGO\"}"
        }
      }
    }
  ]
}
```

### Debug Mode

Backend:
```bash
# Add to backend/.env
NODE_ENV=development
```

Frontend:
```bash
# React DevTools will show in browser
# Open browser console for logs
```

## Production Deployment

### Backend (Heroku/Railway)

1. Create account on Railway.app
2. Connect GitHub repo
3. Add environment variables
4. Deploy

### Frontend (Vercel/Netlify)

1. Create account on Vercel
2. Import GitHub repo
3. Set build command: `npm run build`
4. Set output directory: `build`
5. Add environment variable: `REACT_APP_API_URL`
6. Deploy

### Database (MongoDB Atlas)

1. Create account on mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Update MONGODB_URI in backend .env

## Need Help?

Check the main README.md for:
- Complete API documentation
- Architecture explanation
- Feature details
- Troubleshooting guide
