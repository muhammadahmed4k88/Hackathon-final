const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['admin', 'doctor', 'receptionist', 'patient'], 
    default: 'patient' 
  },
  specialization: { type: String } // Sirf Doctors ke liye
});

module.exports = mongoose.model('User', UserSchema);