// server/app.js
require('dotenv').config(); // Sabse upar hona chahiye
const express = require('express');
const cors = require('cors');
const {connectDB} = require('./config/database'); // { } brackets hata diye hain maine
// Routes
const authRoutes = require('./routes/auth');
// appointment
const appointment = require('./routes/Appointment'); 
// AI Routes
const aiRoutes = require('./routes/aiRoutes');



const app = express();

// Middleware Connections
app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
    res.send('API is running...');
});

// authentication routes
app.use('/api/auth', authRoutes);

// task routes
app.use('/api/tasks', appointment);

// AI routes
app.use('/api/ai', aiRoutes);



// Database Connection & Server Start
const PORT = process.env.PORT || 5000;

// connectDB call karein
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    }); 
}).catch((error) => {
    console.error('Failed to connect to MongoDB:', error);
    process.exit(1); // Exit with failure code
});