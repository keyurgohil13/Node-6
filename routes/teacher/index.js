const express = require('express');

const {teacherDashboard} = require('../../controllers/teacher/teacherController');
const { auth, authorized } = require('../../middlewares/auth/auth');

const route = express.Router();

route.get('/dashboard', auth, authorized(['admin','teacher']),teacherDashboard);

module.exports = route;