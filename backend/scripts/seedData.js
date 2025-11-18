/**
 * Database Seeder Script
 * Run this to populate database with sample data
 * Usage: node scripts/seedData.js
 */
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Region = require('../models/Region');
const ReliefPackage = require('../models/ReliefPackage');
const LedgerEntry = require('../models/LedgerEntry');

dotenv.config();

// Sample data
const users = [
  {
    name: 'Admin User',
    email: 'admin@disaster.com',
    password: 'admin123',
    role: 'Admin',
    organization: 'System Administration'
  },
  {
    name: 'Red Cross NGO',
    email: 'redcross@ngo.com',
    password: 'ngo123',
    role: 'NGO',
    organization: 'Red Cross India'
  },
  {
    name: 'Government Officer',
    email: 'gov@kerala.gov.in',
    password: 'gov123',
    role: 'Government',
    organization: 'Kerala Disaster Management'
  },
  {
    name: 'Field Volunteer',
    email: 'volunteer@relief.com',
    password: 'volunteer123',
    role: 'Volunteer',
    organization: 'Relief Workers Union'
  }
];

const regions = [
  {
    name: 'Coastal District',
    state: 'Kerala',
    country: 'India',
    coordinates: { latitude: 10.8505, longitude: 76.2711 },
    population: 75000,
    disasterType: 'Flood',
    riskLevel: 'High',
    predictedNeeds: {
      foodKits: 45000,
      waterBottles: 75000,
      medicineKits: 15000,
      shelterKits: 18750
    }
  },
  {
    name: 'Mountain Region',
    state: 'Uttarakhand',
    country: 'India',
    coordinates: { latitude: 30.0668, longitude: 79.0193 },
    population: 50000,
    disasterType: 'Landslide',
    riskLevel: 'Critical',
    predictedNeeds: {
      foodKits: 40000,
      waterBottles: 50000,
      medicineKits: 20000,
      shelterKits: 25000
    }
  },
  {
    name: 'Cyclone Affected Area',
    state: 'Odisha',
    country: 'India',
    coordinates: { latitude: 20.9517, longitude: 85.0985 },
    population: 100000,
    disasterType: 'Cyclone',
    riskLevel: 'High',
    predictedNeeds: {
      foodKits: 60000,
      waterBottles: 100000,
      medicineKits: 20000,
      shelterKits: 25000
    }
  },
  {
    name: 'Drought Region',
    state: 'Maharashtra',
    country: 'India',
    coordinates: { latitude: 19.7515, longitude: 75.7139 },
    population: 30000,
    disasterType: 'Drought',
    riskLevel: 'Medium',
    predictedNeeds: {
      foodKits: 12000,
      waterBottles: 15000,
      medicineKits: 6000,
      shelterKits: 7500
    }
  }
];

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

const seedDatabase = async () => {
  try {
    // Clear existing data
    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Region.deleteMany({});
    await ReliefPackage.deleteMany({});
    await LedgerEntry.deleteMany({});

    // Create users
    console.log('Creating users...');
    const createdUsers = await User.create(users);
    console.log(`Created ${createdUsers.length} users`);

    // Create regions
    console.log('Creating regions...');
    const createdRegions = await Region.create(regions);
    console.log(`Created ${createdRegions.length} regions`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\nSample Login Credentials:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('Admin:');
    console.log('  Email: admin@disaster.com');
    console.log('  Password: admin123');
    console.log('\nNGO:');
    console.log('  Email: redcross@ngo.com');
    console.log('  Password: ngo123');
    console.log('\nGovernment:');
    console.log('  Email: gov@kerala.gov.in');
    console.log('  Password: gov123');
    console.log('\nVolunteer:');
    console.log('  Email: volunteer@relief.com');
    console.log('  Password: volunteer123');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run seeder
connectDB().then(seedDatabase);
