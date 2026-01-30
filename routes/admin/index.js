const express = require('express');
const {adminDashboard} = require('../../controllers/admin/adminController');
const { auth,authorized } = require('../../middlewares/auth/auth');

const route = express.Router();

route.get('/dashboard', auth, authorized(['admin']),adminDashboard);

module.exports = route;