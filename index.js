// index.js

const express = require('express');
const app = express();

app.use(express.json());

// Import route files
const patientRoutes = require('./routes/patientRoutes');
const doctorRoutes = require('./routes/doctorRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');

// Base route
app.get('/', (req, res) => {
    res.send('🏥 Welcome to the Hospital Management System API');
});

// Use route middlewares
app.use('/patients', patientRoutes);
app.use('/doctors', doctorRoutes);
app.use('/appointments', appointmentRoutes);

// Server listening
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
});
