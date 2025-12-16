const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  brand: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Tablets', 'Syrups', 'Injections', 'Medical Devices', 'Baby Care', 'Personal Care']
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  stock: {
    type: Number,
    required: true,
    min: 0
  },
  prescriptionRequired: {
    type: Boolean,
    default: false
  },
  description: {
    type: String,
    trim: true
  },
  isVisible: {
    type: Boolean,
    default: true
  },
  image: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

// Virtual for stock status
medicineSchema.virtual('stockStatus').get(function() {
  return this.stock > 0 ? 'In Stock' : 'Out of Stock';
});

// Ensure virtual fields are serialized
medicineSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Medicine', medicineSchema);