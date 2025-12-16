const express = require('express');
const Medicine = require('../models/Medicine');
const router = express.Router();

// Get all medicines with search and filter
router.get('/', async (req, res) => {
  try {
    const { search, category, minPrice, maxPrice, sort } = req.query;
    let medicines;

    if (req.mongoConnected) {
      // Use MongoDB
      let query = { isVisible: true };

      // Search by name or brand
      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { brand: { $regex: search, $options: 'i' } }
        ];
      }

      // Filter by category
      if (category && category !== 'all') {
        query.category = category;
      }

      // Filter by price range
      if (minPrice || maxPrice) {
        query.price = {};
        if (minPrice) query.price.$gte = parseFloat(minPrice);
        if (maxPrice) query.price.$lte = parseFloat(maxPrice);
      }

      let sortOption = {};
      if (sort === 'price-low') sortOption.price = 1;
      else if (sort === 'price-high') sortOption.price = -1;
      else if (sort === 'name') sortOption.name = 1;
      else sortOption.createdAt = -1;

      medicines = await Medicine.find(query).sort(sortOption);
    } else {
      // Use in-memory data
      medicines = req.inMemoryMedicines.filter(medicine => {
        if (!medicine.isVisible) return false;
        
        // Search filter
        if (search) {
          const searchLower = search.toLowerCase();
          if (!medicine.name.toLowerCase().includes(searchLower) && 
              !medicine.brand.toLowerCase().includes(searchLower)) {
            return false;
          }
        }
        
        // Category filter
        if (category && category !== 'all' && medicine.category !== category) {
          return false;
        }
        
        // Price filter
        if (minPrice && medicine.price < parseFloat(minPrice)) return false;
        if (maxPrice && medicine.price > parseFloat(maxPrice)) return false;
        
        return true;
      });

      // Sort medicines
      if (sort === 'price-low') {
        medicines.sort((a, b) => a.price - b.price);
      } else if (sort === 'price-high') {
        medicines.sort((a, b) => b.price - a.price);
      } else if (sort === 'name') {
        medicines.sort((a, b) => a.name.localeCompare(b.name));
      }
    }

    res.json(medicines);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get medicine by ID
router.get('/:id', async (req, res) => {
  try {
    let medicine;
    
    if (req.mongoConnected) {
      medicine = await Medicine.findById(req.params.id);
    } else {
      medicine = req.inMemoryMedicines.find(m => m._id === req.params.id);
    }
    
    if (!medicine) {
      return res.status(404).json({ error: 'Medicine not found' });
    }
    res.json(medicine);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get categories
router.get('/categories/list', async (req, res) => {
  try {
    let categories;
    
    if (req.mongoConnected) {
      categories = await Medicine.distinct('category', { isVisible: true });
    } else {
      const uniqueCategories = [...new Set(
        req.inMemoryMedicines
          .filter(m => m.isVisible)
          .map(m => m.category)
      )];
      categories = uniqueCategories;
    }
    
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;