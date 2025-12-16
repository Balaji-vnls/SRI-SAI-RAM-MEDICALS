const express = require('express');
const multer = require('multer');
const path = require('path');
const Order = require('../models/Order');
const { body, validationResult } = require('express-validator');
const router = express.Router();

// Configure multer for prescription uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/prescriptions/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'prescription-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|pdf/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only images (JPEG, JPG, PNG) and PDF files are allowed'));
    }
  }
});

// Create new order
router.post('/', 
  upload.single('prescription'),
  [
    body('customerName').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
    body('mobileNumber').matches(/^[0-9]{10}$/).withMessage('Please enter a valid 10-digit mobile number'),
    body('medicines').isArray({ min: 1 }).withMessage('At least one medicine is required')
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const orderData = {
        customerName: req.body.customerName,
        mobileNumber: req.body.mobileNumber,
        medicines: JSON.parse(req.body.medicines),
        notes: req.body.notes || ''
      };

      if (req.file) {
        orderData.prescriptionImage = req.file.filename;
      }

      let order;
      
      if (req.mongoConnected) {
        order = new Order(orderData);
        await order.save();
      } else {
        order = {
          _id: Date.now().toString(),
          ...orderData,
          status: 'Pending',
          totalAmount: 0,
          createdAt: new Date(),
          updatedAt: new Date()
        };
        req.inMemoryOrders.push(order);
      }

      res.status(201).json({ 
        message: 'Order request submitted successfully', 
        orderId: order._id 
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);

// Get order by ID
router.get('/:id', async (req, res) => {
  try {
    let order;
    
    if (req.mongoConnected) {
      order = await Order.findById(req.params.id);
    } else {
      order = req.inMemoryOrders.find(o => o._id === req.params.id);
    }
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;