const internshipList = document.getElementById('internship-list');

async function fetchInternships() {
    const response = await fetch('/api/internships');
    const internships = await response.json();

    internshipList.innerHTML = '';

    internships.forEach(internship => {
        const card = document.createElement('div');
        card.classList.add('internship-card');
        card.innerHTML = `
            <h3>${internship.title}</h3>
            <p>${internship.description}</p>
            <p><strong>Duration:</strong> ${internship.duration}</p>
            <p><strong>Seats Available:</strong> ${internship.seatsAvailable}</p>
            <button onclick="registerForInternship(${internship.id})">Register</button>
        `;
        internshipList.appendChild(card);
    });
}

async function registerForInternship(internshipId) {
    // Registration logic will be added later
}

fetchInternships();
