async function loadHospitalDetails() {
    const params = new URLSearchParams(window.location.search);
    const hospitalId = params.get('id');

    try {
        const response = await fetch(`http://localhost:5011/api/hospitals/${hospitalId}`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const hospital = await response.json();

        const detailsContainer = document.getElementById('hospitalDetails');
        const hospitalNameElement = document.getElementById('hospitalName');
        hospitalNameElement.textContent = hospital.name;

        detailsContainer.innerHTML = `
            <div class="card-body">
                <p class="hospital-location"><i class="fas fa-map-marker-alt icon"></i> <strong>Location:</strong> ${hospital.address}</p>
                <div class="decorative-line"></div>

                <div class="hospital-introduction mt-3">
                    <h5><i class="fas fa-info-circle icon"></i> Hospital Introduction</h5>
                    <p>${hospital.introduction}</p>
                </div>
                <div class="decorative-line"></div>

                <div class="contact-info mt-4 p-3 border rounded">
                    <h6><i class="fas fa-phone icon"></i> Contact Information</h6>
                    <p><i class="fas fa-id-badge icon"></i> <strong>Government ID:</strong> ${hospital.govID}</p>
                    <p><i class="fas fa-phone-alt icon"></i> <strong>Phone:</strong> ${hospital.phone}</p>
                    <p><i class="fas fa-envelope icon"></i> <strong>Email:</strong> <a href="mailto:${hospital.email}">${hospital.email}</a></p>
                    <p><i class="fas fa-clock icon"></i> <strong>Opening Timings:</strong> ${hospital.openingTimings}</p>
                    <p><i class="fas fa-clock icon"></i> <strong>Closing Timings:</strong> ${hospital.closingTimings}</p>
                </div>
                <div class="decorative-line"></div>

                ${hospital.photos && hospital.photos.length > 0 ? `
                    <h6 class="mt-4"><i class="fas fa-images icon"></i> Hospital Photos</h6>
                    <div class="photo-gallery">
                        ${hospital.photos.map(photo => `
                            <img src="http://localhost:5011/uploads/${photo.split('/').pop()}" alt="Hospital Photo" class="img-thumbnail">
                        `).join('')}
                    </div>
                ` : '<p>No hospital photos available.</p>'}
                <div class="decorative-line"></div>

                <h5 class="mt-4"><i class="fas fa-user-md icon"></i> Doctors</h5>
                ${hospital.doctors && hospital.doctors.length > 0 ? `
                    <ul class="list-group">
                        ${hospital.doctors.map((doctor, index) => `
                            <li class="list-group-item doctor-card">
                                <div class="row">
                                    <div class="col-md-3">
                                        ${doctor.photos && doctor.photos.length > 0 ? `
                                            <img src="http://localhost:5011/uploads/${doctor.photos[0].split('/').pop()}" alt="Doctor Photo" class="doctor-photo">
                                        ` : '<p>No photo available</p>'}
                                    </div>
                                    <div class="col-md-9">
                                        <h6><i class="fas fa-user-md icon"></i> ${doctor.name}</h6>
                                        <p><i class="fas fa-id-card icon"></i> <strong>Doctor ID:</strong> ${doctor.doctorId}</p>
                                        <p><i class="fas fa-stethoscope icon"></i> <strong>Specialization:</strong> ${doctor.specialization}</p>
                                        <a href="doctor_details.html?hospitalId=${hospital._id}&doctorIndex=${index}" class="btn btn-teal mt-2">
                                            <i class="fas fa-info-circle"></i> Know More
                                        </a>
                                    </div>
                                </div>
                                <div class="light-decorative-line"></div>
                            </li>
                        `).join('')}
                    </ul>
                ` : '<p>No doctors available.</p>'}
            </div>
        `;
    } catch (error) {
        console.error('Error loading hospital details:', error);
        alert('Error loading hospital details.');
    }
}

document.getElementById('appointmentsMadeButton').addEventListener('click', () => {
    const params = new URLSearchParams(window.location.search);
    const hospitalId = params.get('id');
    window.location.href = `appointments_made.html?hospitalId=${hospitalId}`;
});

document.getElementById('backButton').addEventListener('click', () => {
    window.location.href = 'registered_hospitals.html';
});

loadHospitalDetails();
