const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
    patientName: { type: String, required: true },
    patientAge: { type: Number, required: true },
    contactInfo: { type: String, required: true },
    email: { type: String, required: true },
    appointmentDate: { type: Date, required: true },
    doctorName: { type: String, required: true },
    disease: { type: String, required: true },
    symptoms: { type: String, required: true },
    additionalComments: { type: String, required: false },
    hospitalId: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital', required: true },
    status: { type: String, enum: ['pending', 'approved', 'unapproved'], default: 'pending' } // Add status field
});

// Create the Appointment model
const Appointment = mongoose.model('Appointment', appointmentSchema);
module.exports = Appointment;
