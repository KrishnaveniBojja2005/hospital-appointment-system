const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path'); // Import path module
const nodemailer = require('nodemailer'); // Import nodemailer

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Serve static files from the uploads directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log('MongoDB connection error:', err));

// Routes
const hospitalRoutes = require('./routes/hospitals');
app.use('/api/hospitals', hospitalRoutes);

// Import and use appointment routes
const appointmentRoutes = require('./routes/appointments');
app.use('/api/appointments', appointmentRoutes);

// Import and use vaccination update routes
const vaccinationUpdateRoutes = require('./routes/vaccinationUpdates');
app.use('/api/vaccination-updates', vaccinationUpdateRoutes);

// Import and use health campaign update routes
const healthCampaignUpdateRoutes = require('./routes/healthCampaignUpdates'); // Add this line
app.use('/api/health-campaign-updates', healthCampaignUpdateRoutes); // Add this line

// Setup Nodemailer transporter
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL, // Your email from .env
        pass: process.env.EMAIL_PASS, // Your email password from .env
    },
});

// Middleware to make transporter available in routes
app.use((req, res, next) => {
    req.transporter = transporter;
    next();
});

const PORT = process.env.PORT || 5011;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
