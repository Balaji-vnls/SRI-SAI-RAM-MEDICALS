const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// In-memory data for when MongoDB is not available
let inMemoryMedicines = [];
let inMemoryOrders = [];
let mongoConnected = false;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/srisairammedicals', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 3000 // Timeout after 3s instead of 30s
}).then(() => {
  console.log('Connected to MongoDB');
  mongoConnected = true;
}).catch(err => {
  console.log('MongoDB connection error:', err.message);
  console.log('Starting with in-memory data...');
  mongoConnected = false;
  initializeInMemoryData();
});

// Initialize in-memory data immediately for demo purposes
initializeInMemoryData();

// Initialize sample data for in-memory mode
function initializeInMemoryData() {
  inMemoryMedicines = [
    {
      _id: '1',
      name: 'Paracetamol 500mg',
      brand: 'Crocin',
      category: 'Tablets',
      price: 25.50,
      stock: 100,
      prescriptionRequired: false,
      description: 'Pain relief and fever reducer',
      isVisible: true,
      stockStatus: 'In Stock'
    },
    {
      _id: '2',
      name: 'Amoxicillin 500mg',
      brand: 'Novamox',
      category: 'Tablets',
      price: 85.00,
      stock: 50,
      prescriptionRequired: true,
      description: 'Antibiotic for bacterial infections',
      isVisible: true,
      stockStatus: 'In Stock'
    },
    {
      _id: '3',
      name: 'Cetirizine 10mg',
      brand: 'Zyrtec',
      category: 'Tablets',
      price: 45.00,
      stock: 75,
      prescriptionRequired: false,
      description: 'Antihistamine for allergies',
      isVisible: true,
      stockStatus: 'In Stock'
    },
    {
      _id: '4',
      name: 'Cough Syrup',
      brand: 'Benadryl',
      category: 'Syrups',
      price: 65.00,
      stock: 40,
      prescriptionRequired: false,
      description: 'Relief from cough and cold symptoms',
      isVisible: true,
      stockStatus: 'In Stock'
    },
    {
      _id: '5',
      name: 'Paracetamol Syrup',
      brand: 'Calpol',
      category: 'Syrups',
      price: 55.00,
      stock: 60,
      prescriptionRequired: false,
      description: 'Fever and pain relief for children',
      isVisible: true,
      stockStatus: 'In Stock'
    },
    {
      _id: '6',
      name: 'Insulin Injection',
      brand: 'Humulin',
      category: 'Injections',
      price: 450.00,
      stock: 15,
      prescriptionRequired: true,
      description: 'Diabetes management injection',
      isVisible: true,
      stockStatus: 'In Stock'
    },
    {
      _id: '7',
      name: 'Digital Thermometer',
      brand: 'Omron',
      category: 'Medical Devices',
      price: 350.00,
      stock: 25,
      prescriptionRequired: false,
      description: 'Digital fever thermometer',
      isVisible: true,
      stockStatus: 'In Stock'
    },
    {
      _id: '8',
      name: 'Blood Pressure Monitor',
      brand: 'Omron',
      category: 'Medical Devices',
      price: 2500.00,
      stock: 8,
      prescriptionRequired: false,
      description: 'Automatic blood pressure monitor',
      isVisible: true,
      stockStatus: 'In Stock'
    },
    {
      _id: '9',
      name: 'Baby Lotion',
      brand: 'Johnson\'s',
      category: 'Baby Care',
      price: 185.00,
      stock: 40,
      prescriptionRequired: false,
      description: 'Gentle moisturizing lotion for babies',
      isVisible: true,
      stockStatus: 'In Stock'
    },
    {
      _id: '10',
      name: 'Baby Shampoo',
      brand: 'Johnson\'s',
      category: 'Baby Care',
      price: 165.00,
      stock: 35,
      prescriptionRequired: false,
      description: 'No tears baby shampoo',
      isVisible: true,
      stockStatus: 'In Stock'
    },
    {
      _id: '11',
      name: 'Hand Sanitizer',
      brand: 'Dettol',
      category: 'Personal Care',
      price: 85.00,
      stock: 100,
      prescriptionRequired: false,
      description: 'Alcohol-based hand sanitizer',
      isVisible: true,
      stockStatus: 'In Stock'
    },
    {
      _id: '12',
      name: 'Antiseptic Liquid',
      brand: 'Savlon',
      category: 'Personal Care',
      price: 125.00,
      stock: 45,
      prescriptionRequired: false,
      description: 'Antiseptic disinfectant liquid',
      isVisible: true,
      stockStatus: 'In Stock'
    },
    {
      _id: '13',
      name: 'Multivitamin Tablets',
      brand: 'Revital',
      category: 'Personal Care',
      price: 285.00,
      stock: 60,
      prescriptionRequired: false,
      description: 'Daily multivitamin supplement',
      isVisible: true,
      stockStatus: 'In Stock'
    },
    {
      _id: '14',
      name: 'Ibuprofen 400mg',
      brand: 'Brufen',
      category: 'Tablets',
      price: 35.00,
      stock: 80,
      prescriptionRequired: false,
      description: 'Anti-inflammatory pain reliever',
      isVisible: true,
      stockStatus: 'In Stock'
    },
    {
      _id: '15',
      name: 'Iron Syrup',
      brand: 'Ferium XT',
      category: 'Syrups',
      price: 95.00,
      stock: 25,
      prescriptionRequired: true,
      description: 'Iron supplement for anemia',
      isVisible: true,
      stockStatus: 'In Stock'
    },
    {
      _id: '16',
      name: 'Vitamin B12 Injection',
      brand: 'Neurobion',
      category: 'Injections',
      price: 85.00,
      stock: 20,
      prescriptionRequired: true,
      description: 'Vitamin B12 supplement injection',
      isVisible: true,
      stockStatus: 'In Stock'
    },
    {
      _id: '17',
      name: 'Glucometer',
      brand: 'Accu-Chek',
      category: 'Medical Devices',
      price: 1200.00,
      stock: 12,
      prescriptionRequired: false,
      description: 'Blood glucose monitoring device',
      isVisible: true,
      stockStatus: 'In Stock'
    },
    {
      _id: '18',
      name: 'Diaper Rash Cream',
      brand: 'Himalaya',
      category: 'Baby Care',
      price: 95.00,
      stock: 30,
      prescriptionRequired: false,
      description: 'Protective cream for diaper rash',
      isVisible: true,
      stockStatus: 'In Stock'
    },
    {
      _id: '19',
      name: 'Protein Powder',
      brand: 'Protinex',
      category: 'Personal Care',
      price: 450.00,
      stock: 25,
      prescriptionRequired: false,
      description: 'Nutritional protein supplement',
      isVisible: true,
      stockStatus: 'In Stock'
    },
    {
      _id: '20',
      name: 'Face Mask',
      brand: '3M',
      category: 'Personal Care',
      price: 15.00,
      stock: 200,
      prescriptionRequired: false,
      description: 'Disposable surgical face mask',
      isVisible: true,
      stockStatus: 'In Stock'
    }
  ];
  console.log('Initialized in-memory data with', inMemoryMedicines.length, 'medicines');
}

// Make in-memory data available to routes
app.use((req, res, next) => {
  req.inMemoryMedicines = inMemoryMedicines;
  req.inMemoryOrders = inMemoryOrders;
  req.mongoConnected = mongoConnected;
  next();
});

// Routes
app.use('/api/medicines', require('./routes/medicines'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/categories', require('./routes/categories'));

// Serve HTML pages
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/catalog', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'catalog.html'));
});

app.get('/order', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'order.html'));
});

app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

app.get('/location', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'location.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});