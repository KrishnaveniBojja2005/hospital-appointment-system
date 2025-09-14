async function loadHospitals() {
    try {
        const response = await fetch('http://localhost:5011/api/hospitals');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const hospitals = await response.json();
        const hospitalList = document.getElementById('hospitalList');
        hospitalList.innerHTML = ''; // Clear previous entries

        hospitals.forEach(hospital => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><a href="hospital_details.html?id=${hospital._id}">${hospital.name}</a></td>
                <td>${hospital.govID}</td>
                <td>${hospital.address}</td>
                <td>${hospital.phone}</td>
            `;
            hospitalList.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading hospitals:', error);
        alert('Error loading hospitals: ' + error.message);
    }
}

// Load hospitals on page load
loadHospitals();
