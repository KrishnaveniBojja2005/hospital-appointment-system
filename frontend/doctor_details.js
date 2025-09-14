async function loadDoctorDetails() {
    const params = new URLSearchParams(window.location.search);
    const hospitalId = params.get('hospitalId');
    const doctorIndex = parseInt(params.get('doctorIndex'));

    try {
        const response = await fetch(`http://localhost:5011/api/hospitals/${hospitalId}`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const hospital = await response.json();

        // Get the doctor by index
        const doctor = hospital.doctors[doctorIndex];

        if (!doctor) {
            throw new Error('Doctor not found');
        }

        // Populate doctor details on the page
        const doctorInfoElement = document.getElementById('doctorInfo');
        if (!doctorInfoElement) {
            throw new Error('Doctor info container not found in the DOM');
        }

        doctorInfoElement.innerHTML = `
        <div class="doctor-header">
            <img src="${doctor.photos && doctor.photos.length > 0 ? `http://localhost:5011/uploads/${doctor.photos[0].split('/').pop()}` : ''}" alt="Doctor Photo" class="img-thumbnail">
            <div class="doctor-info">
                <h2>${doctor.name}</h2>
                <p><i class="fas fa-id-card"></i> Doctor ID: ${doctor.doctorId}</p>
            </div>
        </div>
        <div class="doctor-details-section">
            <p><i class="fas fa-user-md"></i> <strong>Specialization:</strong> ${doctor.specialization}</p>
            <p><i class="fas fa-phone-alt"></i> <strong>Phone:</strong> ${doctor.phone}</p>
            <p><i class="fas fa-envelope"></i> <strong>Email:</strong> <a href="mailto:${doctor.email}">${doctor.email}</a></p>
        </div>
        <div class="doctor-introduction">
            <h5><i class="fas fa-info-circle"></i> Doctor Introduction</h5>
            <p>${doctor.introduction}</p>
        </div>
        <a href="appointment.html?doctorName=${doctor.name}&hospitalId=${hospitalId}" class="btn-appointment"><i class="fas fa-calendar-plus"></i> Make an Appointment</a>
    `;    
    } catch (error) {
        console.error('Error loading doctor details:', error);
        alert('Error loading doctor details: ' + error.message);
    }
}

// Load doctor details on page load
loadDoctorDetails();
