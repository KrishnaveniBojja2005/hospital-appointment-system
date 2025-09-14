document.getElementById('searchForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const searchQuery = document.getElementById('searchInput').value.trim();
    const errorMessageElement = document.getElementById('errorMessage');
    const resultsList = document.getElementById('searchResults');

    if (!searchQuery) {
        errorMessageElement.textContent = 'Please enter a search term.';
        errorMessageElement.style.display = 'block';
        return;
    }

    // Clear previous results and error message
    resultsList.innerHTML = '';
    errorMessageElement.style.display = 'none';

    // Add loading indicator
    const loadingIndicator = document.createElement('li');
    loadingIndicator.className = 'loading-indicator';
    loadingIndicator.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
    resultsList.appendChild(loadingIndicator);

    try {
        const response = await fetch(`http://localhost:5011/api/hospitals/search?query=${encodeURIComponent(searchQuery)}`);

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const results = await response.json();
        resultsList.innerHTML = ''; // Clear loading message

        if (results.length === 0) {
            resultsList.innerHTML = '<li>No results found.</li>';
            return;
        }

        results.forEach(result => {
            const li = document.createElement('li');
            li.innerHTML = `<a href="hospital_details.html?id=${result._id}">${result.name}</a> - ${result.address}`;
            resultsList.appendChild(li);
        });
    } catch (error) {
        console.error('Error searching hospitals:', error);
        errorMessageElement.textContent = 'Error searching hospitals: ' + error.message;
        errorMessageElement.style.display = 'block';
    }
});
