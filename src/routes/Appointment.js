const mongoose = require('mongoose');


const AppointmentSchema = new mongoose.Schema({
  patientName: { type: String, required: true }, // Ya Patient ID
  doctorName: { type: String, required: true },  // Ya Doctor ID
  date: { type: Date, required: true },
  symptoms: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['pending', 'completed', 'cancelled'], 
    default: 'pending' 
  },
  prescription: { type: String } // Doctor baad mein add karega
});

module.exports = mongoose.model('Appointment', AppointmentSchema);