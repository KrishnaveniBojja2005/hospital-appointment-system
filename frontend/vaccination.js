// Load vaccination updates on page load
loadVaccinationUpdates();

// Function to load vaccination updates
async function loadVaccinationUpdates() {
    try {
        const response = await fetch('http://localhost:5011/api/vaccination-updates');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const updates = await response.json();
        const updatesList = document.getElementById('updatesList');
        updatesList.innerHTML = ''; // Clear the list first

        if (updates.length > 0) {
            updates.forEach(update => {
                const updateCard = document.createElement('div');
                updateCard.classList.add('update-card');
                updateCard.innerHTML = `
                    <h5>${update.vaccineName}</h5>
                    <p><i class="fas fa-syringe icon"></i> <strong>Vaccine Type:</strong> ${update.vaccineType}</p>
                    <p><i class="fas fa-industry icon"></i> <strong>Manufacturer:</strong> ${update.manufacturer}</p>
                    <p><i class="fas fa-users icon"></i> <strong>Age Group:</strong> ${update.ageGroup}</p>
                    <button class="btn btn-link know-more" data-id="${update._id}">Know More</button>
                    <div class="more-details" style="display: none;">
                        <p><i class="fas fa-pills icon"></i> <strong>Available Doses:</strong> ${update.availableDoses}</p>
                        <p><i class="fas fa-calendar-alt icon"></i> <strong>Appointment Date:</strong> ${new Date(update.appointmentDate).toLocaleDateString()}</p>
                        <p><i class="fas fa-exclamation-triangle icon"></i> <strong>Side Effects:</strong> ${update.sideEffects || 'None'}</p>
                        <p><i class="fas fa-hourglass-end icon"></i> <strong>Expiration Date:</strong> ${update.expirationDate ? new Date(update.expirationDate).toLocaleDateString() : 'N/A'}</p>
                        <p><i class="fas fa-map-marker-alt icon"></i> <strong>Location:</strong> ${update.location}</p>
                        <p><i class="fas fa-phone icon"></i> <strong>Contact Info:</strong> ${update.contactInfo}</p>
                        <p><i class="fas fa-info-circle icon"></i> <strong>Details:</strong> ${update.details}</p>
                        ${update.imagePath ? `<img src="http://localhost:5011/${update.imagePath}" alt="${update.vaccineName} image">` : ''}
                    </div>
                `;
                updatesList.appendChild(updateCard);
            });

            // Add click event listeners for "Know More" buttons
            document.querySelectorAll('.know-more').forEach(button => {
                button.addEventListener('click', (event) => {
                    const details = event.target.nextElementSibling;
                    details.style.display = details.style.display === 'none' ? 'block' : 'none';
                    event.target.textContent = details.style.display === 'none' ? 'Know More' : 'Show Less';
                });
            });
        } else {
            updatesList.innerHTML = '<p>No vaccination updates found.</p>';
        }
    } catch (error) {
        console.error('Error loading vaccination updates:', error);
        alert('Error loading vaccination updates: ' + error.message);
    }
}

// Handle form submission
document.getElementById('updateForm').addEventListener('submit', async (event) => {
    event.preventDefault(); // Prevent the default form submission behavior
    const formData = new FormData();
    formData.append('vaccineName', document.getElementById('vaccineName').value);
    formData.append('vaccineType', document.getElementById('vaccineType').value);
    formData.append('manufacturer', document.getElementById('manufacturer').value);
    formData.append('ageGroup', document.getElementById('ageGroup').value);
    formData.append('availableDoses', document.getElementById('availableDoses').value);
    formData.append('appointmentDate', document.getElementById('appointmentDate').value);
    formData.append('sideEffects', document.getElementById('sideEffects').value);
    formData.append('expirationDate', document.getElementById('expirationDate').value);
    formData.append('location', document.getElementById('location').value);
    formData.append('contactInfo', document.getElementById('contactInfo').value);
    formData.append('details', document.getElementById('details').value);
    const imageInput = document.getElementById('image');
    if (imageInput.files.length > 0) {
        formData.append('image', imageInput.files[0]);
    }

    try {
        const response = await fetch('http://localhost:5011/api/vaccination-updates', {
            method: 'POST',
            body: formData
        });
        if (!response.ok) {
            throw new Error('Failed to post vaccination update');
        }
        alert('Vaccination update posted successfully!');
        document.getElementById('updateForm').reset();
        loadVaccinationUpdates(); // Reload updates after posting
    } catch (error) {
        console.error('Error posting vaccination update:', error);
        alert('Error posting vaccination update: ' + error.message);
    }
});
