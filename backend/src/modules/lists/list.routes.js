const express = require('express');
const controller = require('./list.controller');
const auth = require('../../middlewares/auth.middleware');

const router = express.Router();

router.get('/', auth, controller.getLists);
router.post('/', auth, controller.createList);
router.post('/:listId/products', auth, controller.addProduct);
router.patch('/:listId/products/:productId/toggle', auth, controller.toggleProduct);

module.exports = router;
