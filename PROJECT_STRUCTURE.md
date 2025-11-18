# Project Structure Documentation

## Overview
This document explains the organization and purpose of each file and folder in the Disaster Relief Tracking System.

## Directory Structure

```
disaster-relief-system/
│
├── backend/                          # Node.js/Express backend
│   ├── config/
│   │   └── db.js                    # MongoDB connection configuration
│   │
│   ├── controllers/                  # Request handlers (business logic)
│   │   ├── authController.js        # Authentication: register, login, getMe
│   │   ├── userController.js        # User management: list, activate/deactivate
│   │   ├── regionController.js      # Region CRUD and AI predictions
│   │   └── packageController.js     # Package CRUD and status updates
│   │
│   ├── middleware/
│   │   └── auth.js                  # JWT verification and role-based access
│   │
│   ├── models/                       # Mongoose schemas (database structure)
│   │   ├── User.js                  # User schema with password hashing
│   │   ├── Region.js                # Disaster region with AI predictions
│   │   ├── ReliefPackage.js         # Relief package with status history
│   │   └── LedgerEntry.js           # Blockchain-style immutable ledger
│   │
│   ├── routes/                       # API endpoint definitions
│   │   ├── authRoutes.js            # /api/auth/* routes
│   │   ├── userRoutes.js            # /api/users/* routes
│   │   ├── regionRoutes.js          # /api/regions/* routes
│   │   └── packageRoutes.js         # /api/packages/* routes
│   │
│   ├── services/                     # Business logic services
│   │   ├── aiService.js             # AI prediction algorithms
│   │   ├── blockchainService.js     # Blockchain simulation with hashing
│   │   └── userService.js           # User-related utilities
│   │
│   ├── scripts/
│   │   └── seedData.js              # Database seeder for sample data
│   │
│   ├── .env.example                 # Environment variables template
│   ├── package.json                 # Backend dependencies
│   └── server.js                    # Express app entry point
│
├── frontend/                         # React frontend
│   ├── public/
│   │   └── index.html               # HTML template
│   │
│   ├── src/
│   │   ├── components/              # Reusable React components
│   │   │   ├── Navbar.js            # Navigation bar with role-based links
│   │   │   └── PrivateRoute.js      # Protected route wrapper
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.js       # Global authentication state
│   │   │
│   │   ├── pages/                   # Page components (routes)
│   │   │   ├── Home.js              # Public landing page with stats
│   │   │   ├── Login.js             # Login form
│   │   │   ├── Register.js          # Registration form
│   │   │   ├── Dashboard.js         # NGO/Government dashboard
│   │   │   ├── AdminDashboard.js    # Admin user management
│   │   │   ├── VolunteerDashboard.js # Volunteer status updates
│   │   │   ├── RegionsList.js       # Public regions view
│   │   │   └── PackageDetails.js    # Package info + blockchain ledger
│   │   │
│   │   ├── services/                # API communication layer
│   │   │   ├── api.js               # Axios instance with interceptors
│   │   │   ├── authService.js       # Authentication API calls
│   │   │   ├── packageService.js    # Package API calls
│   │   │   └── regionService.js     # Region API calls
│   │   │
│   │   ├── styles/                  # CSS files
│   │   │   ├── index.css            # Global styles
│   │   │   ├── App.css              # App-level styles
│   │   │   ├── Auth.css             # Login/Register styles
│   │   │   ├── Dashboard.css        # Dashboard styles
│   │   │   ├── Home.css             # Home page styles
│   │   │   ├── Navbar.css           # Navigation styles
│   │   │   ├── PackageDetails.css   # Package detail styles
│   │   │   └── Regions.css          # Regions list styles
│   │   │
│   │   ├── App.js                   # Main app component with routing
│   │   └── index.js                 # React entry point
│   │
│   └── package.json                 # Frontend dependencies
│
├── .gitignore                        # Git ignore rules
├── README.md                         # Main project documentation
├── SETUP_GUIDE.md                    # Installation and setup instructions
├── VIVA_QUESTIONS.md                 # Common viva questions and answers
└── PROJECT_STRUCTURE.md              # This file

```

## Key Files Explained

### Backend

#### server.js
- Entry point for the Express application
- Sets up middleware (CORS, JSON parsing)
- Connects to MongoDB
- Registers all routes
- Starts the server

#### Models
**User.js**
- Stores user credentials and role
- Pre-save hook for password hashing
- Method to compare passwords

**Region.js**
- Disaster-affected regions
- AI-predicted risk levels and resource needs
- Geographic coordinates

**ReliefPackage.js**
- Relief supplies tracking
- Status history array
- References to User (source) and Region (destination)

**LedgerEntry.js**
- Blockchain-style immutable log
- Each entry has hash and previousHash
- Links form a chain for verification

#### Services
**aiService.js**
- Rule-based AI prediction algorithm
- Calculates risk scores
- Estimates resource requirements
- Generates recommendations

**blockchainService.js**
- Creates ledger entries with SHA256 hashing
- Verifies chain integrity
- Retrieves complete package history

#### Controllers
- Handle HTTP requests
- Call services for business logic
- Return JSON responses
- Error handling

#### Middleware
**auth.js**
- `authMiddleware`: Verifies JWT token
- `roleMiddleware`: Checks user role
- Attaches user to request object

### Frontend

#### App.js
- Main component with React Router
- Wraps app in AuthProvider
- Defines all routes (public and protected)

#### Context
**AuthContext.js**
- Global authentication state
- Login, logout, register functions
- Provides user data to all components

#### Services
**api.js**
- Axios instance with base URL
- Request interceptor: adds JWT token
- Response interceptor: handles 401 errors

**authService.js**
- Login/register API calls
- Token management in localStorage
- Get current user

**packageService.js**
- Package CRUD operations
- Status updates
- Ledger retrieval
- Statistics

**regionService.js**
- Region listing
- AI prediction calls
- High-risk regions

#### Pages
Each page is a complete view:
- **Home**: Public landing with statistics
- **Login/Register**: Authentication forms
- **Dashboard**: Role-specific dashboards
- **PackageDetails**: Shows blockchain ledger
- **RegionsList**: Filterable regions view

#### Components
**Navbar**
- Role-based navigation links
- User info display
- Logout button

**PrivateRoute**
- Protects routes requiring authentication
- Checks user role
- Redirects if unauthorized

## Data Flow

### Authentication Flow
```
User → Login Form → authService.login() → Backend /api/auth/login
→ JWT Token → localStorage → AuthContext → All Components
```

### Package Creation Flow
```
NGO User → Dashboard → Create Form → packageService.createPackage()
→ Backend /api/packages → Create Package + Ledger Entry
→ Response → Update UI
```

### Status Update Flow
```
Volunteer → Search Package → Update Form → packageService.updatePackageStatus()
→ Backend /api/packages/:id/status → Update Package + Add Ledger Entry
→ Blockchain Hash Calculation → Response → Update UI
```

### AI Prediction Flow
```
Admin → Region Form → regionService.predictRisk()
→ Backend /api/regions/predict → aiService.predictRisk()
→ Calculate Risk Score → Update Region → Response → Update UI
```

## API Endpoints Summary

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Users (Admin only)
- `GET /api/users` - List all users
- `PATCH /api/users/:id/toggle-active` - Activate/deactivate
- `PATCH /api/users/:id/role` - Update role

### Regions
- `GET /api/regions` - List all regions (Public)
- `GET /api/regions/high-risk` - High-risk regions (Public)
- `GET /api/regions/:id` - Single region (Public)
- `POST /api/regions` - Create region (Admin)
- `POST /api/regions/predict` - AI prediction (Admin, NGO, Gov)

### Packages
- `GET /api/packages` - List packages (Protected)
- `GET /api/packages/:id` - Single package (Protected)
- `POST /api/packages` - Create package (NGO, Gov, Admin)
- `PATCH /api/packages/:id/status` - Update status (NGO, Gov, Volunteer, Admin)
- `GET /api/packages/:id/ledger` - Blockchain ledger (Protected)
- `GET /api/packages/stats/overview` - Statistics (Protected)

## Security Features

1. **Password Hashing**: bcrypt with salt
2. **JWT Tokens**: Signed with secret key
3. **Role-Based Access**: Middleware checks user role
4. **Input Validation**: Mongoose schema validation
5. **CORS**: Configured for specific origins
6. **Environment Variables**: Sensitive data in .env

## Database Collections

1. **users**: User accounts and authentication
2. **regions**: Disaster-affected areas
3. **reliefpackages**: Relief supplies tracking
4. **ledgerentries**: Blockchain-style audit log

## Technologies Used

### Backend
- Node.js v14+
- Express.js v4
- MongoDB v5+
- Mongoose v7
- JWT (jsonwebtoken)
- bcryptjs
- crypto (built-in)

### Frontend
- React v18
- React Router v6
- Axios
- Context API
- CSS3

## Development Workflow

1. **Start MongoDB**: Ensure database is running
2. **Backend**: `cd backend && npm run dev`
3. **Frontend**: `cd frontend && npm start`
4. **Seed Data**: `cd backend && node scripts/seedData.js`
5. **Test**: Use provided credentials or register new users

## File Naming Conventions

- **Components**: PascalCase (e.g., `Navbar.js`)
- **Services**: camelCase (e.g., `authService.js`)
- **Styles**: kebab-case or PascalCase (e.g., `Auth.css`)
- **Routes**: camelCase (e.g., `authRoutes.js`)
- **Controllers**: camelCase (e.g., `authController.js`)

## Best Practices Followed

1. **Separation of Concerns**: Controllers, services, routes separated
2. **DRY Principle**: Reusable components and services
3. **Error Handling**: Try-catch blocks everywhere
4. **Consistent API**: RESTful conventions
5. **Code Comments**: Explaining complex logic
6. **Environment Variables**: No hardcoded secrets
7. **Modular Structure**: Easy to maintain and scale
