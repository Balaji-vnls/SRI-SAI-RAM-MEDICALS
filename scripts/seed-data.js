const mongoose = require('mongoose');
const Medicine = require('../models/Medicine');
require('dotenv').config();

// Sample medicine data
const sampleMedicines = [
  // Tablets
  {
    name: 'Paracetamol 500mg',
    brand: 'Crocin',
    category: 'Tablets',
    price: 25.50,
    stock: 100,
    prescriptionRequired: false,
    description: 'Pain relief and fever reducer'
  },
  {
    name: 'Amoxicillin 500mg',
    brand: 'Novamox',
    category: 'Tablets',
    price: 85.00,
    stock: 50,
    prescriptionRequired: true,
    description: 'Antibiotic for bacterial infections'
  },
  {
    name: 'Cetirizine 10mg',
    brand: 'Zyrtec',
    category: 'Tablets',
    price: 45.00,
    stock: 75,
    prescriptionRequired: false,
    description: 'Antihistamine for allergies'
  },
  {
    name: 'Omeprazole 20mg',
    brand: 'Prilosec',
    category: 'Tablets',
    price: 120.00,
    stock: 30,
    prescriptionRequired: true,
    description: 'Proton pump inhibitor for acid reflux'
  },
  {
    name: 'Ibuprofen 400mg',
    brand: 'Brufen',
    category: 'Tablets',
    price: 35.00,
    stock: 80,
    prescriptionRequired: false,
    description: 'Anti-inflammatory pain reliever'
  },

  // Syrups
  {
    name: 'Cough Syrup',
    brand: 'Benadryl',
    category: 'Syrups',
    price: 65.00,
    stock: 40,
    prescriptionRequired: false,
    description: 'Relief from cough and cold symptoms'
  },
  {
    name: 'Paracetamol Syrup',
    brand: 'Calpol',
    category: 'Syrups',
    price: 55.00,
    stock: 60,
    prescriptionRequired: false,
    description: 'Fever and pain relief for children'
  },
  {
    name: 'Iron Syrup',
    brand: 'Ferium XT',
    category: 'Syrups',
    price: 95.00,
    stock: 25,
    prescriptionRequired: true,
    description: 'Iron supplement for anemia'
  },
  {
    name: 'Antacid Syrup',
    brand: 'Digene',
    category: 'Syrups',
    price: 45.00,
    stock: 35,
    prescriptionRequired: false,
    description: 'Relief from acidity and heartburn'
  },

  // Injections
  {
    name: 'Insulin Injection',
    brand: 'Humulin',
    category: 'Injections',
    price: 450.00,
    stock: 15,
    prescriptionRequired: true,
    description: 'Diabetes management injection'
  },
  {
    name: 'Vitamin B12 Injection',
    brand: 'Neurobion',
    category: 'Injections',
    price: 85.00,
    stock: 20,
    prescriptionRequired: true,
    description: 'Vitamin B12 supplement injection'
  },
  {
    name: 'Tetanus Injection',
    brand: 'TT Vaccine',
    category: 'Injections',
    price: 125.00,
    stock: 10,
    prescriptionRequired: true,
    description: 'Tetanus toxoid vaccine'
  },

  // Medical Devices
  {
    name: 'Digital Thermometer',
    brand: 'Omron',
    category: 'Medical Devices',
    price: 350.00,
    stock: 25,
    prescriptionRequired: false,
    description: 'Digital fever thermometer'
  },
  {
    name: 'Blood Pressure Monitor',
    brand: 'Omron',
    category: 'Medical Devices',
    price: 2500.00,
    stock: 8,
    prescriptionRequired: false,
    description: 'Automatic blood pressure monitor'
  },
  {
    name: 'Glucometer',
    brand: 'Accu-Chek',
    category: 'Medical Devices',
    price: 1200.00,
    stock: 12,
    prescriptionRequired: false,
    description: 'Blood glucose monitoring device'
  },
  {
    name: 'Pulse Oximeter',
    brand: 'BPL',
    category: 'Medical Devices',
    price: 1800.00,
    stock: 15,
    prescriptionRequired: false,
    description: 'Oxygen saturation monitor'
  },

  // Baby Care
  {
    name: 'Baby Lotion',
    brand: 'Johnson\'s',
    category: 'Baby Care',
    price: 185.00,
    stock: 40,
    prescriptionRequired: false,
    description: 'Gentle moisturizing lotion for babies'
  },
  {
    name: 'Baby Shampoo',
    brand: 'Johnson\'s',
    category: 'Baby Care',
    price: 165.00,
    stock: 35,
    prescriptionRequired: false,
    description: 'No tears baby shampoo'
  },
  {
    name: 'Diaper Rash Cream',
    brand: 'Himalaya',
    category: 'Baby Care',
    price: 95.00,
    stock: 30,
    prescriptionRequired: false,
    description: 'Protective cream for diaper rash'
  },
  {
    name: 'Baby Formula',
    brand: 'Nestlé',
    category: 'Baby Care',
    price: 650.00,
    stock: 20,
    prescriptionRequired: false,
    description: 'Infant formula milk powder'
  },

  // Personal Care
  {
    name: 'Hand Sanitizer',
    brand: 'Dettol',
    category: 'Personal Care',
    price: 85.00,
    stock: 100,
    prescriptionRequired: false,
    description: 'Alcohol-based hand sanitizer'
  },
  {
    name: 'Antiseptic Liquid',
    brand: 'Savlon',
    category: 'Personal Care',
    price: 125.00,
    stock: 45,
    prescriptionRequired: false,
    description: 'Antiseptic disinfectant liquid'
  },
  {
    name: 'Multivitamin Tablets',
    brand: 'Revital',
    category: 'Personal Care',
    price: 285.00,
    stock: 60,
    prescriptionRequired: false,
    description: 'Daily multivitamin supplement'
  },
  {
    name: 'Protein Powder',
    brand: 'Protinex',
    category: 'Personal Care',
    price: 450.00,
    stock: 25,
    prescriptionRequired: false,
    description: 'Nutritional protein supplement'
  },
  {
    name: 'Face Mask',
    brand: '3M',
    category: 'Personal Care',
    price: 15.00,
    stock: 200,
    prescriptionRequired: false,
    description: 'Disposable surgical face mask'
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/srisairammedicals');
    console.log('Connected to MongoDB');

    // Clear existing medicines
    await Medicine.deleteMany({});
    console.log('Cleared existing medicines');

    // Insert sample medicines
    await Medicine.insertMany(sampleMedicines);
    console.log(`Inserted ${sampleMedicines.length} sample medicines`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

// Run the seed function
seedDatabase();