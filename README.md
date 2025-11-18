# Intelligent Disaster Relief Tracking System

A full-stack MERN application that uses AI predictions and blockchain-style immutable ledgers to track disaster relief distribution with transparency and accountability.

## 🌟 Features

### Core Functionality
- **AI-Powered Risk Assessment**: Mock AI module predicts disaster risk levels and resource requirements
- **Blockchain-Style Tracking**: Immutable ledger entries with SHA256 hashing for package tracking
- **Role-Based Access Control**: Admin, NGO, Government, Volunteer, and Public roles
- **Real-Time Package Tracking**: Monitor relief packages from dispatch to delivery
- **Transparent Distribution**: Public dashboard showing relief statistics

### User Roles

1. **Admin**
   - Manage all users (activate/deactivate accounts)
   - View system-wide statistics
   - Manage regions and disaster data

2. **NGO / Government**
   - Create relief missions for affected regions
   - Create and dispatch relief packages
   - Track package status and history

3. **Volunteer / Field Officer**
   - Update package status from the field
   - Confirm deliveries with location data
   - Add notes and observations

4. **Public**
   - View overall relief distribution statistics
   - See high-risk regions
   - Access transparency reports

## 🛠️ Tech Stack

### Backend
- Node.js & Express.js
- MongoDB & Mongoose
- JWT Authentication
- bcryptjs for password hashing
- crypto for blockchain hashing

### Frontend
- React.js (with Hooks)
- React Router for navigation
- Axios for API calls
- Context API for state management

## 📁 Project Structure

```
disaster-relief-system/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # Authentication logic
│   │   ├── userController.js     # User management
│   │   ├── regionController.js   # Region management
│   │   └── packageController.js  # Package CRUD operations
│   ├── middleware/
│   │   └── auth.js               # JWT & role-based middleware
│   ├── models/
│   │   ├── User.js               # User schema
│   │   ├── Region.js             # Region schema
│   │   ├── ReliefPackage.js      # Package schema
│   │   └── LedgerEntry.js        # Blockchain ledger schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── regionRoutes.js
│   │   └── packageRoutes.js
│   ├── services/
│   │   ├── aiService.js          # AI prediction logic
│   │   └── blockchainService.js  # Blockchain simulation
│   ├── .env.example
│   ├── package.json
│   └── server.js                 # Entry point
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   └── PrivateRoute.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── Dashboard.js
    │   │   ├── AdminDashboard.js
    │   │   ├── VolunteerDashboard.js
    │   │   ├── RegionsList.js
    │   │   └── PackageDetails.js
    │   ├── services/
    │   │   ├── api.js
    │   │   ├── authService.js
    │   │   ├── packageService.js
    │   │   └── regionService.js
    │   ├── styles/
    │   │   └── [CSS files]
    │   ├── App.js
    │   └── index.js
    └── package.json
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/disaster-relief
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d
NODE_ENV=development
```

5. Start the server:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (optional):
```
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm start
```

Frontend will run on `http://localhost:3000`

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Users (Admin only)
- `GET /api/users` - Get all users
- `PATCH /api/users/:id/toggle-active` - Activate/deactivate user
- `PATCH /api/users/:id/role` - Update user role

### Regions
- `GET /api/regions` - Get all regions (Public)
- `GET /api/regions/high-risk` - Get high-risk regions (Public)
- `GET /api/regions/:id` - Get single region (Public)
- `POST /api/regions` - Create region (Admin)
- `POST /api/regions/predict` - AI risk prediction (Admin, NGO, Gov)

### Packages
- `GET /api/packages` - Get all packages (Protected)
- `GET /api/packages/:id` - Get single package (Protected)
- `POST /api/packages` - Create package (NGO, Gov, Admin)
- `PATCH /api/packages/:id/status` - Update status (NGO, Gov, Volunteer, Admin)
- `GET /api/packages/:id/ledger` - Get blockchain ledger (Protected)
- `GET /api/packages/stats/overview` - Get statistics (Protected)

## 🔐 Authentication Flow

1. User registers with email, password, and role
2. Password is hashed using bcrypt
3. JWT token is generated on login
4. Token is stored in localStorage
5. Token is sent in Authorization header for protected routes
6. Middleware verifies token and checks user role

## 🤖 AI Module

The AI service uses rule-based logic to predict:
- Risk level (Low, Medium, High, Critical)
- Resource requirements (food, water, medicine, shelter)
- Confidence score
- Recommendations

Factors considered:
- Population size
- Disaster type severity
- Historical disaster data
- Weather conditions (mocked)

## 🔗 Blockchain Simulation

Each package status change creates an immutable ledger entry:
- **Hash**: SHA256(packageId + action + timestamp + previousHash + actor + location)
- **Chain**: Each entry links to previous via previousHash
- **Verification**: System can verify chain integrity
- **Transparency**: Complete audit trail visible to all

## 🎨 UI Features

- Responsive design for mobile and desktop
- Color-coded risk levels and status badges
- Real-time statistics dashboard
- Interactive package tracking timeline
- Blockchain ledger visualization

## 🧪 Testing the Application

### Sample Test Flow

1. **Register as Admin**:
   - Email: admin@test.com
   - Password: admin123
   - Role: Admin

2. **Create a Region** (Admin Dashboard):
   - Name: "Coastal District"
   - State: "Kerala"
   - Population: 50000
   - Disaster Type: "Flood"

3. **Run AI Prediction**:
   - System calculates risk level and needs

4. **Register as NGO**:
   - Email: ngo@test.com
   - Password: ngo123
   - Role: NGO

5. **Create Relief Package** (NGO Dashboard):
   - Type: Food
   - Quantity: 100
   - Destination: Select created region

6. **Register as Volunteer**:
   - Email: volunteer@test.com
   - Password: volunteer123
   - Role: Volunteer

7. **Update Package Status** (Volunteer Dashboard):
   - Search by Package ID
   - Update status to "In Transit" or "Delivered"

8. **View Blockchain Ledger**:
   - Click on package to see complete immutable history

## 📝 Key Concepts for Viva

### 1. Why Blockchain for Relief Tracking?
- **Immutability**: Once recorded, data cannot be altered
- **Transparency**: All stakeholders can verify transactions
- **Accountability**: Clear audit trail prevents corruption
- **Trust**: No single point of control

### 2. How AI Helps in Disaster Management?
- **Predictive Analysis**: Forecast high-risk areas
- **Resource Optimization**: Calculate exact needs
- **Priority Setting**: Identify critical regions first
- **Data-Driven Decisions**: Remove guesswork

### 3. Role-Based Access Control Benefits?
- **Security**: Users only access what they need
- **Accountability**: Actions tied to specific roles
- **Workflow**: Clear separation of responsibilities
- **Scalability**: Easy to add new roles

### 4. MERN Stack Advantages?
- **JavaScript Everywhere**: Same language for frontend and backend
- **JSON**: Seamless data flow
- **React**: Component-based, reusable UI
- **MongoDB**: Flexible schema for evolving requirements
- **Node.js**: Fast, scalable backend

## 🔧 Future Enhancements

- Real ML model integration (TensorFlow.js)
- Actual blockchain implementation (Ethereum, Hyperledger)
- Mobile app (React Native)
- SMS/Email notifications
- GPS tracking integration
- Multi-language support
- Advanced analytics and reporting
- QR code scanning for packages

## 📄 License

MIT License - Feel free to use for educational purposes

## 👥 Contributors

Built as a B.Tech project demonstrating full-stack development with AI and blockchain concepts.
