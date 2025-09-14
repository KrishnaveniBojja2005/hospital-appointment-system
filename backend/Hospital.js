const mongoose = require('mongoose');

// Define the doctor schema
const doctorSchema = new mongoose.Schema({
    name: { type: String, required: true },
    specialization: { type: String, required: true },
    fee: { type: Number, required: true },
    doctorId: { type: String, required: true },
    availableTimings: { type: String, required: true },
    qualifications: { type: String, required: true },
    introduction: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    photos: [{ type: String }] // Array of photo paths for each doctor
});

// Define the hospital schema
const hospitalSchema = new mongoose.Schema({
    name: { type: String, required: true },
    govID: { type: String, required: true },
    address: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    introduction: { type: String, required: true },
    openingTimings: { type: String, required: true },
    closingTimings: { type: String, required: true },
    photos: [{ type: String }],
    doctors: [doctorSchema]
});

// Create the Hospital model
const Hospital = mongoose.model('Hospital', hospitalSchema);
module.exports = Hospital;
