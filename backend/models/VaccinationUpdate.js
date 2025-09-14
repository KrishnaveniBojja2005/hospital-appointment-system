const mongoose = require('mongoose');

const VaccinationUpdateSchema = new mongoose.Schema({
    vaccineName: {
        type: String,
        required: true,
    },
    vaccineType: {
        type: String,
        required: true,
    },
    manufacturer: {
        type: String,
        required: true,
    },
    ageGroup: {
        type: String,
        required: true,
    },
    availableDoses: {
        type: Number,
        required: true,
    },
    appointmentDate: {
        type: Date,
        required: true,
    },
    sideEffects: {
        type: String,
    },
    expirationDate: {
        type: Date,
    },
    location: {
        type: String,
        required: true,
    },
    contactInfo: {
        type: String,
        required: true,
    },
    details: {
        type: String,
        required: true,
    },
    imagePath: {
        type: String,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const VaccinationUpdate = mongoose.model('VaccinationUpdate', VaccinationUpdateSchema);
module.exports = VaccinationUpdate;
