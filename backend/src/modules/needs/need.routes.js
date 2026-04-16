const express = require('express');
const controller = require('./need.controller');
const auth = require('../../middlewares/auth.middleware');
const authorize = require('../../middlewares/authorize.middleware');

const router = express.Router();

router.post('/', auth, controller.createNeed);
router.get('/', auth, controller.listNeeds);
router.get('/:id', auth, controller.getNeedById);
router.patch('/:id/approve', auth, authorize('ADMIN', 'MANAGER'), controller.approveNeed);
router.patch('/:id/reject', auth, authorize('ADMIN', 'MANAGER'), controller.rejectNeed);

module.exports = router;
