const express = require('express');
const sweetController = require('../controllers/sweets.controller');
const { authenticate, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Public routes
router.get('/', sweetController.getAllSweets.bind(sweetController));
router.get('/search', sweetController.searchSweets.bind(sweetController));

// Protected routes
router.use(authenticate);

// Sweet CRUD operations (Protected)
router.post('/', sweetController.createSweet.bind(sweetController));
router.put('/:id', sweetController.updateSweet.bind(sweetController));
router.delete('/:id', requireAdmin, sweetController.deleteSweet.bind(sweetController));

// Inventory management (Protected)
router.post('/:id/purchase', sweetController.purchaseSweet.bind(sweetController));
router.post('/:id/restock', requireAdmin, sweetController.restockSweet.bind(sweetController));

module.exports = router;
