async function loadAppointments() {
    const params = new URLSearchParams(window.location.search);
    const hospitalId = params.get('hospitalId');

    try {
        const response = await fetch(`http://localhost:5011/api/appointments?hospitalId=${hospitalId}`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const appointments = await response.json();

        const appointmentsList = document.getElementById('appointmentsList');
        if (appointments.length > 0) {
            appointments.forEach(appointment => {
                const appointmentCard = document.createElement('div');
                appointmentCard.classList.add('appointment-card');
                appointmentCard.innerHTML = `
                    <h5><i class="fas fa-user-md"></i> ${appointment.patientName} (${appointment.patientAge} years)</h5>
                    <p><strong>Contact:</strong> ${appointment.contactInfo} | <strong>Email:</strong> <a href="mailto:${appointment.email}">${appointment.email}</a></p>
                    <p><strong>Appointment Date:</strong> ${new Date(appointment.appointmentDate).toLocaleString()}</p>
                    <p><strong>Doctor:</strong> ${appointment.doctorName}</p>
                    <p><strong>Disease:</strong> ${appointment.disease}</p>
                    <p><strong>Symptoms:</strong> ${appointment.symptoms}</p>
                    ${appointment.additionalComments ? `<p><strong>Comments:</strong> ${appointment.additionalComments}</p>` : ''}
                    
                    <button class="btn btn-teal approve-btn" data-id="${appointment._id}" 
                        ${appointment.status === 'approved' || appointment.status === 'unapproved' ? 'disabled' : ''}>
                        ${appointment.status === 'approved' ? 'Approved' : 'Approve'}
                    </button>
                    <button class="btn btn-teal unapprove-btn" data-id="${appointment._id}" 
                        ${appointment.status === 'unapproved' ? 'disabled' : ''}>
                        ${appointment.status === 'unapproved' ? 'Unapproved' : 'Unapprove'}
                    </button>
                `;
                appointmentsList.appendChild(appointmentCard);
                
                // Decorative line between appointments
                const divider = document.createElement('div');
                divider.classList.add('divider');
                appointmentsList.appendChild(divider);
            });
        } else {
            appointmentsList.innerHTML = '<p>No appointments found.</p>';
        }

        // Add event listeners for approve and unapprove buttons
        document.querySelectorAll('.approve-btn').forEach(button => {
            button.addEventListener('click', () => approveAppointment(button.getAttribute('data-id'), button));
        });

        document.querySelectorAll('.unapprove-btn').forEach(button => {
            button.addEventListener('click', () => {
                const reason = prompt('Enter the reason for unapproval:');
                if (reason) unapproveAppointment(button.getAttribute('data-id'), reason, button);
            });
        });

    } catch (error) {
        console.error('Error loading appointments:', error);
        alert('Error loading appointments: ' + error.message);
    }
}

// Approve appointment
async function approveAppointment(id, approveButton) {
    try {
        const response = await fetch(`http://localhost:5011/api/appointments/${id}/approve`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
        });
        const result = await response.json();
        if (response.ok) {
            alert(result.message);

            // Disable the approve button and enable the unapprove button
            const unapproveButton = approveButton.closest('.appointment-card').querySelector('.unapprove-btn');
            approveButton.textContent = 'Approved';
            approveButton.disabled = true;
            unapproveButton.disabled = false;
        } else {
            alert(result.error || 'Error approving appointment');
        }
    } catch (error) {
        console.error('Error approving appointment:', error);
        alert('Error approving appointment: ' + error.message);
    }
}

// Unapprove appointment
async function unapproveAppointment(id, reason, unapproveButton) {
    try {
        const response = await fetch(`http://localhost:5011/api/appointments/${id}/unapprove`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ reason }),
        });
        const result = await response.json();
        if (response.ok) {
            alert(result.message);

            // Disable both approve and unapprove buttons after unapproval
            const approveButton = unapproveButton.closest('.appointment-card').querySelector('.approve-btn');
            unapproveButton.textContent = 'Unapproved';
            unapproveButton.disabled = true;
            approveButton.disabled = true;
        } else {
            alert(result.error || 'Error unapproving appointment');
        }
    } catch (error) {
        console.error('Error unapproving appointment:', error);
        alert('Error unapproving appointment: ' + error.message);
    }
}

// Back button
document.getElementById('backButton').addEventListener('click', () => {
    window.history.back();
});

// Load appointments on page load
loadAppointments();
