const express = require('express');
const router = express.Router();
const {createAppointment , deleteAppointment , getAppointments , updateAppointment} = require('../controllers/taskController');

// public routes
router.post('/', createAppointment);
router.get('/', getAppointments);
router.put('/:id', updateAppointment);
router.delete('/:id', deleteAppointment);


module.exports = router;
