document.getElementById('appointmentForm').addEventListener('submit', async (event) => {
    event.preventDefault();

    const params = new URLSearchParams(window.location.search);
    const hospitalId = params.get('hospitalId');
    const doctorName = params.get('doctorName');

    const patientName = document.getElementById('patientName').value;
    const patientAge = document.getElementById('patientAge').value;
    const contactInfo = document.getElementById('contactInfo').value;
    const email = document.getElementById('email').value;
    const appointmentDate = document.getElementById('appointmentDate').value;
    const disease = document.getElementById('disease').value;
    const symptoms = document.getElementById('symptoms').value;
    const additionalComments = document.getElementById('additionalComments').value;

    const appointmentData = {
        patientName,
        patientAge,
        contactInfo,
        email,
        appointmentDate: new Date(appointmentDate), // Convert to Date object
        doctorName,
        disease,
        symptoms,
        additionalComments,
        hospitalId // Include hospitalId
    };

    try {
        const response = await fetch('http://localhost:5011/api/appointments', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(appointmentData),
        });

        if (!response.ok) {
            throw new Error('Failed to submit appointment');
        }

        alert('Appointment made successfully!');
        // Optionally redirect to a confirmation page or reset the form
        document.getElementById('appointmentForm').reset();
    } catch (error) {
        console.error('Error making appointment:', error);
        alert('Error making appointment: ' + error.message);
    }
});
