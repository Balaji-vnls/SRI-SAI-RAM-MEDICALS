const express = require('express');
const Medicine = require('../models/Medicine');
const router = express.Router();

// Get all categories with medicine count
router.get('/', async (req, res) => {
  try {
    const categories = [
      'Tablets',
      'Syrups', 
      'Injections',
      'Medical Devices',
      'Baby Care',
      'Personal Care'
    ];

    let categoriesWithCount;

    if (req.mongoConnected) {
      categoriesWithCount = await Promise.all(
        categories.map(async (category) => {
          const count = await Medicine.countDocuments({ 
            category: category, 
            isVisible: true 
          });
          return { name: category, count };
        })
      );
    } else {
      categoriesWithCount = categories.map(category => {
        const count = req.inMemoryMedicines.filter(m => 
          m.category === category && m.isVisible
        ).length;
        return { name: category, count };
      });
    }

    res.json(categoriesWithCount);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;