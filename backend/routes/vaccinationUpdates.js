const express = require('express');
const router = express.Router();
const VaccinationUpdate = require('../models/VaccinationUpdate');
const multer = require('multer');
const path = require('path');

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    },
});

const upload = multer({ storage: storage });

// Create a new vaccination update
router.post('/', upload.single('image'), async (req, res) => {
    try {
        const {
            vaccineName,
            vaccineType,
            manufacturer,
            ageGroup,
            availableDoses,
            appointmentDate,
            sideEffects,
            expirationDate,
            location,
            contactInfo,
            details,
        } = req.body;

        const vaccinationUpdate = new VaccinationUpdate({
            vaccineName,
            vaccineType,
            manufacturer,
            ageGroup,
            availableDoses,
            appointmentDate,
            sideEffects,
            expirationDate,
            location,
            contactInfo,
            details,
            imagePath: req.file ? req.file.path : null,
        });

        await vaccinationUpdate.save();
        res.status(201).send(vaccinationUpdate);
    } catch (error) {
        console.error('Error saving vaccination update:', error);
        res.status(400).send({ error: 'Error saving vaccination update' });
    }
});

// Fetch all vaccination updates
router.get('/', async (req, res) => {
    try {
        const updates = await VaccinationUpdate.find();
        res.json(updates);
    } catch (error) {
        console.error('Error fetching vaccination updates:', error);
        res.status(500).json({ error: 'Failed to fetch vaccination updates' });
    }
});

module.exports = router;
