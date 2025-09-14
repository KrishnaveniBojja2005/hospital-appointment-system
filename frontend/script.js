let currentDoctorIndex = 0; // To track the current doctor step
const doctors = []; // Store doctor details in an array

// Step navigation for hospital details
document.getElementById('nextBtn1').addEventListener('click', () => {
    document.getElementById('step1').style.display = 'none';
    document.getElementById('doctorStepsContainer').style.display = 'block';
    addDoctorStep(); // Add the first doctor step
});

// Function to add a new doctor details step
function addDoctorStep() {
    const doctorDetailsHTML = `
        <div class="doctorDetails" id="doctorStep${currentDoctorIndex}">
            <h5>Doctor ${currentDoctorIndex + 1}</h5>
            <div class="form-group">
                <input type="text" class="form-control" placeholder="Doctor Name" required>
            </div>
            <div class="form-group">
                <input type="text" class="form-control" placeholder="Specialization" required>
            </div>
            <div class="form-group">
                <input type="number" class="form-control" placeholder="Consultation Fee" required>
            </div>
            <div class="form-group">
                <input type="text" class="form-control" placeholder="Doctor ID" required>
            </div>
            <div class="form-group">
                <input type="text" class="form-control" placeholder="Available Timings" required>
            </div>
            <div class="form-group">
                <input type="text" class="form-control" placeholder="Educational Qualifications" required>
            </div>
            <div class="form-group">
                <input type="text" class="form-control" placeholder="Introduction" required>
            </div>
            <div class="form-group">
                <input type="tel" class="form-control" placeholder="Phone Number" required>
            </div>
            <div class="form-group">
                <input type="email" class="form-control" placeholder="Email" required>
            </div>
            <div class="form-group">
                <input type="file" class="form-control" placeholder="Doctor Photos" accept="image/*" multiple required>
            </div>
        </div>
    `;
    
    const doctorDetailsContainer = document.querySelector('.doctorDetailsContainer');
    doctorDetailsContainer.insertAdjacentHTML('beforeend', doctorDetailsHTML);
    
    // Display only the current doctor's step
    document.querySelectorAll('.doctorDetails').forEach((step, index) => {
        step.style.display = index === currentDoctorIndex ? 'block' : 'none';
    });
}

// Previous button to go back
document.getElementById('prevBtn1').addEventListener('click', () => {
    if (currentDoctorIndex > 0) {
        currentDoctorIndex--; // Decrement the doctor index
        updateDoctorSteps(); // Update to show the previous doctor's step
    } else {
        document.getElementById('doctorStepsContainer').style.display = 'none'; // Hide doctor steps
        document.getElementById('step1').style.display = 'block'; // Show hospital details
    }
});

// Next Doctor button to add a new doctor step
document.getElementById('nextDoctorBtn').addEventListener('click', () => {
    if (currentDoctorIndex >= 0) {
        gatherDoctorDetails(); // Store current doctor's details
        currentDoctorIndex++; // Increment doctor index
        addDoctorStep(); // Add new doctor step
    }
});

// Function to update visibility of doctor steps
function updateDoctorSteps() {
    document.querySelectorAll('.doctorDetails').forEach((step, index) => {
        step.style.display = index === currentDoctorIndex ? 'block' : 'none';
    });
}

// Function to gather doctor details from the form
function gatherDoctorDetails() {
    const currentStep = document.getElementById(`doctorStep${currentDoctorIndex}`);
    const doctorName = currentStep.querySelector('input[placeholder="Doctor Name"]').value;
    const specialization = currentStep.querySelector('input[placeholder="Specialization"]').value;
    const fee = parseInt(currentStep.querySelector('input[placeholder="Consultation Fee"]').value, 10);
    const doctorId = currentStep.querySelector('input[placeholder="Doctor ID"]').value;
    const availableTimings = currentStep.querySelector('input[placeholder="Available Timings"]').value;
    const qualifications = currentStep.querySelector('input[placeholder="Educational Qualifications"]').value;
    const introduction = currentStep.querySelector('input[placeholder="Introduction"]').value;
    const doctorPhone = currentStep.querySelector('input[placeholder="Phone Number"]').value;
    const doctorEmail = currentStep.querySelector('input[placeholder="Email"]').value;

    // Get doctor photos
    const doctorPhotos = currentStep.querySelector('input[placeholder="Doctor Photos"]').files || [];

    doctors.push({
        name: doctorName,
        specialization: specialization,
        fee: fee,
        doctorId: doctorId,
        availableTimings: availableTimings,
        qualifications: qualifications,
        introduction: introduction,
        phone: doctorPhone,
        email: doctorEmail,
        photos: Array.from(doctorPhotos) // Ensure it's always an array
    });
}

// Submit form
document.getElementById('hospitalForm').addEventListener('submit', async (e) => {
    e.preventDefault(); // Prevent default form submission

    // Gather hospital details
    const hospitalName = document.getElementById('hospitalName').value;
    const govID = document.getElementById('govID').value; // Government ID
    const hospitalAddress = document.getElementById('hospitalAddress').value;
    const hospitalPhone = document.getElementById('hospitalPhone').value;
    const hospitalEmail = document.getElementById('hospitalEmail').value;
    const hospitalIntroduction = document.getElementById('hospitalIntroduction').value;
    const hospitalOpeningTimings = document.getElementById('hospitalOpeningTimings').value;
    const hospitalClosingTimings = document.getElementById('hospitalClosingTimings').value;

    // Gather hospital photos
    const hospitalPhotos = document.getElementById('hospitalPhotos').files;

    // Gather details of the last doctor
    gatherDoctorDetails();

    console.log("Submitting data:", {
        name: hospitalName,
        govID: govID,
        address: hospitalAddress,
        phone: hospitalPhone,
        email: hospitalEmail,
        introduction: hospitalIntroduction,
        openingTimings: hospitalOpeningTimings,
        closingTimings: hospitalClosingTimings,
        doctors: doctors, // Send the array of doctors
        photos: Array.from(hospitalPhotos) // Convert FileList to an array
    });

    try {
        const formData = new FormData();
        formData.append('name', hospitalName);
        formData.append('govID', govID);
        formData.append('address', hospitalAddress);
        formData.append('phone', hospitalPhone);
        formData.append('email', hospitalEmail);
        formData.append('introduction', hospitalIntroduction);
        formData.append('openingTimings', hospitalOpeningTimings);
        formData.append('closingTimings', hospitalClosingTimings);
        
        // Append each doctor's details to formData
        doctors.forEach((doctor, index) => {
            if (doctor) { // Check if doctor is defined
                Object.keys(doctor).forEach(key => {
                    formData.append(`doctors[${index}][${key}]`, doctor[key]);
                });
                // Append each doctor photo to formData
                if (Array.isArray(doctor.photos)) {
                    doctor.photos.forEach(photo => {
                        formData.append(`doctors[${index}][photos]`, photo);
                    });
                }
            }
        });

        // Append each hospital photo file to formData
        Array.from(hospitalPhotos).forEach(photo => {
            formData.append('photos', photo);
        });

        const response = await fetch('http://localhost:5011/api/hospitals/register', {
            method: 'POST',
            body: formData,
        });

        // Check response status
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || "Failed to register hospital");
        }
        const data = await response.json();
        alert(data.message);
        document.getElementById('hospitalForm').reset();
        document.getElementById('step1').style.display = 'block';
        document.getElementById('doctorStepsContainer').style.display = 'none';
        doctors.length = 0; // Clear doctors array for future submissions
    } catch (error) {
        console.error('Error:', error.message);
        alert('Error: ' + error.message);
    }
});
