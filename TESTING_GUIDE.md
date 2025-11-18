# Testing Guide

## Manual Testing Scenarios

### Scenario 1: Complete Relief Distribution Flow

#### Step 1: Setup (5 minutes)
1. Start MongoDB
2. Start backend: `cd backend && npm run dev`
3. Start frontend: `cd frontend && npm start`
4. Seed database: `cd backend && node scripts/seedData.js`

#### Step 2: Admin Creates Region (2 minutes)
1. Login as Admin:
   - Email: `admin@disaster.com`
   - Password: `admin123`
2. Go to Admin Dashboard
3. Click "Regions Overview" tab
4. Verify 4 sample regions are visible
5. Note the high-risk regions

#### Step 3: NGO Creates Relief Package (3 minutes)
1. Logout and login as NGO:
   - Email: `redcross@ngo.com`
   - Password: `ngo123`
2. Go to Dashboard
3. Click "Create New Package"
4. Fill form:
   - Type: Food
   - Quantity: 100
   - Destination: Coastal District (High Risk)
5. Click Create
6. Note the Package ID (e.g., PKG-1234567890-ABC)
7. Verify package appears in table with status "Created"

#### Step 4: NGO Dispatches Package (2 minutes)
1. In Dashboard, find the created package
2. Click on package to view details
3. Verify blockchain ledger shows:
   - Block 0: Created
   - Hash and previousHash visible
4. Update status to "Dispatched"
5. Add location: "Warehouse A, Mumbai"
6. Add notes: "Dispatched via truck #123"
7. Verify new ledger entry (Block 1) created

#### Step 5: Volunteer Updates Status (3 minutes)
1. Logout and login as Volunteer:
   - Email: `volunteer@relief.com`
   - Password: `volunteer123`
2. Go to Volunteer Dashboard
3. Enter Package ID from Step 3
4. Click Search
5. Verify package details displayed
6. Update status to "In Transit"
7. Add location: "Checkpoint B, Highway 47"
8. Add notes: "Package in good condition"
9. Submit update
10. Verify success message

#### Step 6: Verify Blockchain Integrity (2 minutes)
1. Login as any user
2. Navigate to package details
3. View blockchain ledger
4. Verify:
   - Block 0: Created (previousHash: "0")
   - Block 1: Dispatched (previousHash = Block 0 hash)
   - Block 2: In Transit (previousHash = Block 1 hash)
   - Chain verification shows "✓ Chain Verified"

#### Step 7: Public View (2 minutes)
1. Logout
2. Go to Home page (no login required)
3. Verify statistics:
   - Total packages: 1
   - In Transit: 1
   - Delivered: 0
4. View high-risk regions
5. Click "View All Regions"
6. Filter by "High Risk"
7. Verify Coastal District and Cyclone Area shown

#### Step 8: Complete Delivery (2 minutes)
1. Login as Volunteer
2. Search for package
3. Update status to "Delivered"
4. Add location: "Relief Camp, Coastal District"
5. Add notes: "Delivered to camp coordinator"
6. Submit
7. Verify blockchain has 4 blocks
8. Check public stats updated (Delivered: 1)

**Total Time: ~20 minutes**

---

### Scenario 2: AI Risk Prediction

#### Test AI Prediction API
1. Login as Admin or NGO
2. Use API testing tool (Postman) or create UI form
3. Send POST to `/api/regions/predict`:
```json
{
  "population": 80000,
  "disasterType": "Earthquake",
  "pastDisasters": 3,
  "weatherSeverity": "severe"
}
```
4. Verify response:
```json
{
  "success": true,
  "prediction": {
    "riskLevel": "Critical",
    "riskScore": 88,
    "predictedNeeds": {
      "foodKits": 48000,
      "waterBottles": 80000,
      "medicineKits": 16000,
      "shelterKits": 20000
    },
    "confidence": 90,
    "recommendations": [
      "Immediate evacuation may be required",
      "Deploy emergency response teams",
      ...
    ]
  }
}
```

---

### Scenario 3: Admin User Management

#### Test User Activation/Deactivation
1. Login as Admin
2. Go to Admin Dashboard
3. Click "Users Management" tab
4. Find NGO user
5. Click "Deactivate"
6. Verify status changes to "Inactive"
7. Logout
8. Try to login as NGO
9. Verify error: "Account is deactivated"
10. Login as Admin again
11. Activate the NGO user
12. Verify NGO can login again

---

### Scenario 4: Role-Based Access Control

#### Test Unauthorized Access
1. Login as Volunteer
2. Try to access `/admin` route
3. Verify redirect to unauthorized page
4. Try to create package via API
5. Verify 403 Forbidden error
6. Login as NGO
7. Verify can create packages
8. Try to access `/admin`
9. Verify denied

---

### Scenario 5: Blockchain Tampering Detection

#### Test Chain Integrity (Manual)
1. Create a package with multiple status updates
2. View blockchain ledger
3. Copy a hash value
4. Using MongoDB Compass or CLI:
   - Find the ledger entry
   - Manually change the "action" field
   - Save
5. Refresh package details page
6. Verify chain verification shows "✗ Chain Tampered"
7. Restore original data

---

## API Testing with Postman

### Setup Postman Collection

#### 1. Create Environment
- Variable: `baseUrl` = `http://localhost:5000/api`
- Variable: `token` = (will be set after login)

#### 2. Authentication Tests

**Register User**
```
POST {{baseUrl}}/auth/register
Body (JSON):
{
  "name": "Test User",
  "email": "test@test.com",
  "password": "test123",
  "role": "NGO",
  "organization": "Test NGO"
}
```

**Login**
```
POST {{baseUrl}}/auth/login
Body (JSON):
{
  "email": "test@test.com",
  "password": "test123"
}

Test Script:
pm.environment.set("token", pm.response.json().token);
```

**Get Current User**
```
GET {{baseUrl}}/auth/me
Headers:
Authorization: Bearer {{token}}
```

#### 3. Region Tests

**Get All Regions**
```
GET {{baseUrl}}/regions
```

**Get High-Risk Regions**
```
GET {{baseUrl}}/regions/high-risk
```

**Create Region (Admin only)**
```
POST {{baseUrl}}/regions
Headers:
Authorization: Bearer {{token}}
Body (JSON):
{
  "name": "Test Region",
  "state": "Test State",
  "coordinates": {
    "latitude": 12.34,
    "longitude": 56.78
  },
  "population": 10000,
  "disasterType": "Flood"
}
```

**AI Prediction**
```
POST {{baseUrl}}/regions/predict
Headers:
Authorization: Bearer {{token}}
Body (JSON):
{
  "population": 50000,
  "disasterType": "Flood",
  "pastDisasters": 2,
  "weatherSeverity": "high"
}
```

#### 4. Package Tests

**Create Package**
```
POST {{baseUrl}}/packages
Headers:
Authorization: Bearer {{token}}
Body (JSON):
{
  "type": "Food",
  "quantity": 100,
  "destinationRegion": "REGION_ID_HERE"
}
```

**Get All Packages**
```
GET {{baseUrl}}/packages
Headers:
Authorization: Bearer {{token}}
```

**Update Package Status**
```
PATCH {{baseUrl}}/packages/PACKAGE_ID/status
Headers:
Authorization: Bearer {{token}}
Body (JSON):
{
  "status": "In Transit",
  "location": "Checkpoint A",
  "notes": "Package moving smoothly"
}
```

**Get Package Ledger**
```
GET {{baseUrl}}/packages/PACKAGE_ID/ledger
Headers:
Authorization: Bearer {{token}}
```

**Get Package Stats**
```
GET {{baseUrl}}/packages/stats/overview
Headers:
Authorization: Bearer {{token}}
```

---

## Automated Testing (Future)

### Unit Tests (Jest)

```javascript
// Example: aiService.test.js
describe('AI Service', () => {
  test('should predict high risk for large population', () => {
    const result = AIService.predictRisk({
      population: 100000,
      disasterType: 'Earthquake',
      pastDisasters: 3,
      weatherSeverity: 'severe'
    });
    
    expect(result.riskLevel).toBe('Critical');
    expect(result.riskScore).toBeGreaterThan(70);
  });
});
```

### Integration Tests

```javascript
// Example: package.test.js
describe('Package API', () => {
  test('should create package with ledger entry', async () => {
    const response = await request(app)
      .post('/api/packages')
      .set('Authorization', `Bearer ${token}`)
      .send({
        type: 'Food',
        quantity: 100,
        destinationRegion: regionId
      });
    
    expect(response.status).toBe(201);
    expect(response.body.data.packageId).toBeDefined();
    
    // Verify ledger entry created
    const ledger = await LedgerEntry.findOne({ 
      packageId: response.body.data.packageId 
    });
    expect(ledger).toBeDefined();
  });
});
```

---

## Performance Testing

### Load Testing with Artillery

```yaml
# artillery.yml
config:
  target: 'http://localhost:5000'
  phases:
    - duration: 60
      arrivalRate: 10
scenarios:
  - name: "Get Regions"
    flow:
      - get:
          url: "/api/regions"
```

Run: `artillery run artillery.yml`

---

## Security Testing

### 1. SQL Injection Test
Try injecting in login:
```json
{
  "email": "admin@test.com' OR '1'='1",
  "password": "anything"
}
```
Expected: Should fail (Mongoose prevents this)

### 2. XSS Test
Try creating package with script:
```json
{
  "type": "<script>alert('XSS')</script>",
  "quantity": 100
}
```
Expected: Should be sanitized

### 3. JWT Tampering
1. Get valid token
2. Modify payload (change role to Admin)
3. Try to access admin routes
Expected: Should fail (signature invalid)

---

## Browser Testing

### Browsers to Test
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

### Responsive Testing
- Desktop: 1920x1080, 1366x768
- Tablet: 768x1024
- Mobile: 375x667, 414x896

---

## Accessibility Testing

### Tools
- Chrome Lighthouse
- WAVE Browser Extension
- Screen reader (NVDA/JAWS)

### Checklist
- [ ] All images have alt text
- [ ] Forms have labels
- [ ] Keyboard navigation works
- [ ] Color contrast meets WCAG AA
- [ ] Focus indicators visible
- [ ] ARIA labels where needed

---

## Test Data

### Sample Users
```javascript
Admin: admin@disaster.com / admin123
NGO: redcross@ngo.com / ngo123
Government: gov@kerala.gov.in / gov123
Volunteer: volunteer@relief.com / volunteer123
```

### Sample Regions
- Coastal District (Kerala) - High Risk - Flood
- Mountain Region (Uttarakhand) - Critical - Landslide
- Cyclone Area (Odisha) - High Risk - Cyclone
- Drought Region (Maharashtra) - Medium - Drought

---

## Bug Reporting Template

```markdown
**Title**: Brief description

**Environment**:
- OS: Windows 10
- Browser: Chrome 120
- Backend: Running on localhost:5000
- Frontend: Running on localhost:3000

**Steps to Reproduce**:
1. Login as NGO
2. Create package
3. Click submit

**Expected Result**:
Package should be created

**Actual Result**:
Error message displayed

**Screenshots**:
[Attach screenshot]

**Console Errors**:
[Paste console errors]

**Severity**: High/Medium/Low
```

---

## Testing Checklist

### Before Demo/Viva
- [ ] MongoDB is running
- [ ] Backend server starts without errors
- [ ] Frontend builds successfully
- [ ] Database seeded with sample data
- [ ] All 4 user roles can login
- [ ] Can create package
- [ ] Can update package status
- [ ] Blockchain ledger displays correctly
- [ ] Public pages load without login
- [ ] Statistics are accurate
- [ ] No console errors
- [ ] Responsive on mobile
- [ ] All links work
- [ ] Logout works properly

### Common Issues to Check
- [ ] CORS errors resolved
- [ ] JWT token not expired
- [ ] MongoDB connection stable
- [ ] Port conflicts resolved
- [ ] Environment variables set
- [ ] Dependencies installed
- [ ] Browser cache cleared
