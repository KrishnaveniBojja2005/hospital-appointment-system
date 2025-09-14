const express = require('express');
const router = express.Router();
const Hospital = require('../models/Hospital');
const multer = require('multer');
const path = require('path');

// Ensure uploads directory exists
const fs = require('fs');
const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)){
    fs.mkdirSync(uploadsDir);
}

// Set up storage for uploaded files
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadsDir); // Specify the upload directory
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname)); // Rename file to include timestamp
    }
});

// Initialize multer
const upload = multer({ storage: storage });

// Register a new hospital
router.post('/register', upload.fields([
    { name: 'photos', maxCount: 10 },
    { name: 'doctors[0][photos]', maxCount: 5 },
    { name: 'doctors[1][photos]', maxCount: 5 },
    { name: 'doctors[2][photos]', maxCount: 5 },
    { name: 'doctors[3][photos]', maxCount: 5 },
    { name: 'doctors[4][photos]', maxCount: 5 }
]), async (req, res) => {
    const { name, govID, address, phone, email, introduction, openingTimings, closingTimings } = req.body;

    // Validate required fields (add more as necessary)
    if (!name || !govID || !address) {
        return res.status(400).json({ error: 'Name, Government ID, and Address are required.' });
    }

    // Create the hospital object with data from req.body
    const hospital = new Hospital({
        name,
        govID,
        address,
        phone,
        email,
        introduction,
        openingTimings,
        closingTimings,
        photos: req.files['photos'] ? req.files['photos'].map(file => file.path.replace(/\\/g, '/')) : [], // Store paths of uploaded hospital photos
        doctors: req.body.doctors.map((doctor, index) => ({
            name: doctor.name,
            specialization: doctor.specialization,
            fee: doctor.fee,
            doctorId: doctor.doctorId,
            availableTimings: doctor.availableTimings,
            qualifications: doctor.qualifications,
            introduction: doctor.introduction,
            phone: doctor.phone,
            email: doctor.email,
            photos: req.files[`doctors[${index}][photos]`] ? req.files[`doctors[${index}][photos]`].map(file => file.path.replace(/\\/g, '/')) : [], // Store paths of uploaded doctor photos
        }))
    });

    try {
        await hospital.save();
        res.status(201).json({ message: 'Hospital registered successfully!' });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Get all hospitals
router.get('/', async (req, res) => {
    try {
        const hospitals = await Hospital.find();
        res.status(200).json(hospitals);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Search hospitals by name, doctor name, or disease name
router.get('/search', async (req, res) => {
    const query = req.query.query;

    if (typeof query !== 'string' || !query.trim()) {
        return res.status(400).json({ error: 'Invalid search query' });
    }

    try {
        const hospitals = await Hospital.find({
            $or: [
                { name: { $regex: query, $options: 'i' } },
                { 'doctors.name': { $regex: query, $options: 'i' } },
                { 'doctors.specialization': { $regex: query, $options: 'i' } }
            ]
        });
        res.status(200).json(hospitals);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Get hospital details by ID
router.get('/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const hospital = await Hospital.findById(id);
        if (!hospital) {
            return res.status(404).json({ error: 'Hospital not found' });
        }
        res.status(200).json(hospital);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = router;
