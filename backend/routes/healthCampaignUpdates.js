const express = require('express');
const router = express.Router();
const HealthCampaignUpdate = require('../models/HealthCampaignUpdate');
const multer = require('multer');
const path = require('path');

// Setup storage for image uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname)); // Append extension
    }
});
const upload = multer({ storage });

// GET all health campaign updates
router.get('/', async (req, res) => {
    try {
        const updates = await HealthCampaignUpdate.find();
        res.json(updates);
    } catch (error) {
        res.status(500).send('Server error: ' + error.message);
    }
});

// POST a new health campaign update
router.post('/', upload.single('image'), async (req, res) => {
    try {
        const newUpdate = new HealthCampaignUpdate({
            title: req.body.title,
            date: req.body.date,
            location: req.body.location,
            description: req.body.description,
            contactInfo: req.body.contactInfo,
            targetAudience: req.body.targetAudience,
            campaignType: req.body.campaignType,
            registrationLink: req.body.registrationLink,
            duration: req.body.duration,
            keyActivities: req.body.keyActivities,
            expectedOutcomes: req.body.expectedOutcomes,
            organizerName: req.body.organizerName,
            imagePath: req.file ? req.file.path : null // Store image path if uploaded
        });
        await newUpdate.save();
        res.status(201).json(newUpdate);
    } catch (error) {
        res.status(500).send('Server error: ' + error.message);
    }
});

module.exports = router;
