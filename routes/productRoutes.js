const express = require('express');
const path = require('path'); // <-- You forgot to import path
const productController = require('../controllers/productController');

const router = express.Router();

// Add a product
router.post('/add-product/:firmId', productController.addProduct);

// Get all products by firm
router.get('/:firmId/products', productController.getProductByFirm);

// Serve uploaded images
router.get('/uploads/:imageName', (req, res) => {
  const imageName = req.params.imageName;
  res.setHeader('Content-Type', 'image/jpeg'); // <-- fixed typo: res.setHeader, not req.headersSend
  res.sendFile(path.join(__dirname, '..', 'uploads', imageName));
});

// Delete product by ID
router.delete('/:productId', productController.deleteProductById);

module.exports = router;
