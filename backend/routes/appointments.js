const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');
const Hospital = require('../models/Hospital');  // Import Hospital model
const nodemailer = require('nodemailer');

// Create a new appointment
router.post('/', async (req, res) => {
    try {
        const appointment = new Appointment(req.body);
        await appointment.save();
        res.status(201).send(appointment);
    } catch (error) {
        console.error('Error saving appointment:', error);
        res.status(400).send({ error: 'Error saving appointment' });
    }
});

// Fetch appointments by hospital ID
router.get('/', async (req, res) => {
    const hospitalId = req.query.hospitalId;
    try {
        const appointments = await Appointment.find({ hospitalId });
        res.json(appointments);
    } catch (error) {
        console.error('Error fetching appointments:', error);
        res.status(500).json({ error: 'Failed to fetch appointments' });
    }
});

// Approve an appointment
router.patch('/:id/approve', async (req, res) => {
    const { id } = req.params;
    try {
        const appointment = await Appointment.findById(id);
        if (!appointment) {
            return res.status(404).send({ error: 'Appointment not found' });
        }

        // Check if appointment is already approved
        if (appointment.status === 'approved') {
            return res.status(400).send({ error: 'Appointment is already approved' });
        }

        // Fetch hospital details
        const hospital = await Hospital.findById(appointment.hospitalId);
        const hospitalName = hospital ? hospital.name : 'Unknown Hospital';

        // Update the appointment status to approved
        appointment.status = 'approved';
        await appointment.save();

        // Send approval email with all appointment details
        await sendEmail(
            appointment.email,
            'Your Appointment is Approved',
            `
            Dear ${appointment.patientName},

            Your appointment with ${hospitalName} has been approved. Here are the details of your appointment:

            - **Appointment Date**: ${new Date(appointment.appointmentDate).toLocaleString()}
            - **Doctor**: ${appointment.doctorName}
            - **Disease**: ${appointment.disease}
            - **Symptoms**: ${appointment.symptoms}
            - **Comments**: ${appointment.additionalComments ? appointment.additionalComments : 'No additional comments'}

            Contact Information:
            - **Phone**: ${appointment.contactInfo}
            - **Email**: ${appointment.email}

            Thank you for choosing ${hospitalName}. We look forward to seeing you soon.

            Best regards,
            ${hospitalName} Team
            `
        );

        res.send({ message: 'Appointment approved successfully' });
    } catch (error) {
        console.error('Error approving appointment:', error);
        res.status(500).send({ error: 'Error approving appointment' });
    }
});

// Unapprove an appointment
router.patch('/:id/unapprove', async (req, res) => {
    const { id } = req.params;
    const { reason } = req.body; // Reason for unapproval
    try {
        const appointment = await Appointment.findById(id);
        if (!appointment) {
            return res.status(404).send({ error: 'Appointment not found' });
        }

        // Fetch hospital details
        const hospital = await Hospital.findById(appointment.hospitalId);
        const hospitalName = hospital ? hospital.name : 'Unknown Hospital';

        // Update the appointment status to unapproved
        appointment.status = 'unapproved';
        await appointment.save();

        // Send unapproval email with all appointment details
        await sendEmail(
            appointment.email,
            'Your Appointment is Unapproved',
            `
            Dear ${appointment.patientName},

            We regret to inform you that your appointment with ${hospitalName} on ${new Date(appointment.appointmentDate).toLocaleString()} has been unapproved. 

            Reason: ${reason}

            Here are the details of your appointment:

            - **Doctor**: ${appointment.doctorName}
            - **Disease**: ${appointment.disease}
            - **Symptoms**: ${appointment.symptoms}
            - **Comments**: ${appointment.additionalComments ? appointment.additionalComments : 'No additional comments'}

            Contact Information:
            - **Phone**: ${appointment.contactInfo}
            - **Email**: ${appointment.email}

            Please feel free to contact us for further information.

            Best regards,
            ${hospitalName} Team
            `
        );

        res.send({ message: 'Appointment unapproved successfully' });
    } catch (error) {
        console.error('Error unapproving appointment:', error);
        res.status(500).send({ error: 'Error unapproving appointment' });
    }
});

// Function to send emails
async function sendEmail(to, subject, text) {
    let transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL, // Your email
            pass: process.env.EMAIL_PASS, // Your app password
        },
    });

    let mailOptions = {
        from: process.env.EMAIL,
        to: to,
        subject: subject,
        html: `<pre>${text}</pre>`, // Ensure formatting in email body
    };

    return transporter.sendMail(mailOptions);
}

module.exports = router;
