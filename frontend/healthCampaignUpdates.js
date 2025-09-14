// Load health campaign updates on page load
loadHealthCampaignUpdates();

// Function to load health campaign updates
async function loadHealthCampaignUpdates() {
    try {
        const response = await fetch('http://localhost:5011/api/health-campaign-updates');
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
                    <h5>${update.title}</h5>
                    <p><strong>Date:</strong> ${new Date(update.date).toLocaleDateString()}</p>
                    <p><strong>Location:</strong> ${update.location}</p>
                    <button class="btn btn-primary know-more-btn" onclick="toggleDetails('${update._id}', this)">Know More</button>
                    <div class="details" id="${update._id}">
                        <p><strong>Description:</strong> ${update.description}</p>
                        <p><strong>Contact Info:</strong> ${update.contactInfo}</p>
                        <p><strong>Target Audience:</strong> ${update.targetAudience || 'N/A'}</p>
                        <p><strong>Campaign Type:</strong> ${update.campaignType || 'N/A'}</p>
                        <p><strong>Registration Link:</strong> <a href="${update.registrationLink}" target="_blank">${update.registrationLink || 'N/A'}</a></p>
                        <p><strong>Duration:</strong> ${update.duration || 'N/A'}</p>
                        <p><strong>Key Activities:</strong> ${update.keyActivities || 'None'}</p>
                        <p><strong>Expected Outcomes:</strong> ${update.expectedOutcomes || 'N/A'}</p>
                        <p><strong>Organizer Name:</strong> ${update.organizerName || 'N/A'}</p>
                        ${update.imagePath ? `<img src="http://localhost:5011/${update.imagePath}" alt="${update.title} image">` : ''}
                    </div>
                `;
                updatesList.appendChild(updateCard);
            });
        } else {
            updatesList.innerHTML = '<p>No health campaign updates found.</p>';
        }
    } catch (error) {
        console.error('Error loading health campaign updates:', error);
        alert('Error loading health campaign updates: ' + error.message);
    }
}

// Toggle visibility of additional details
function toggleDetails(updateId, button) {
    const detailsElement = document.getElementById(updateId);
    const isVisible = detailsElement.style.display === "block";

    detailsElement.style.display = isVisible ? "none" : "block";
    button.textContent = isVisible ? "Know More" : "See Less"; // Toggle button text
}

// Handle form submission
document.getElementById('updateForm').addEventListener('submit', async (event) => {
    event.preventDefault(); // Prevent the default form submission behavior
    const formData = new FormData();
    
    // Append form data
    formData.append('title', document.getElementById('title').value);
    formData.append('date', document.getElementById('date').value);
    formData.append('location', document.getElementById('location').value);
    formData.append('description', document.getElementById('description').value);
    formData.append('contactInfo', document.getElementById('contactInfo').value);
    formData.append('targetAudience', document.getElementById('targetAudience').value);
    formData.append('campaignType', document.getElementById('campaignType').value);
    formData.append('registrationLink', document.getElementById('registrationLink').value);
    formData.append('duration', document.getElementById('duration').value);
    formData.append('keyActivities', document.getElementById('keyActivities').value);
    formData.append('expectedOutcomes', document.getElementById('expectedOutcomes').value);
    formData.append('organizerName', document.getElementById('organizerName').value);
    const imageInput = document.getElementById('image');
    if (imageInput.files.length > 0) {
        formData.append('image', imageInput.files[0]);
    }

    try {
        const response = await fetch('http://localhost:5011/api/health-campaign-updates', {
            method: 'POST',
            body: formData
        });
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        alert('Health campaign update submitted successfully!');
        document.getElementById('updateForm').reset(); // Reset the form
        loadHealthCampaignUpdates(); // Refresh the list
    } catch (error) {
        console.error('Error submitting health campaign update:', error);
        alert('Error submitting health campaign update: ' + error.message);
    }
});
