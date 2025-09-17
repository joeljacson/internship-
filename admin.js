const internshipList = document.getElementById('internship-list');
const addInternshipForm = document.getElementById('add-internship-form');
const registrationList = document.getElementById('registration-list');

const user = JSON.parse(localStorage.getItem('user'));

if (!user || user.role !== 'ADMIN') {
    window.location.href = 'login.html';
}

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
            <button onclick="editInternship(${internship.id})">Edit</button>
            <button onclick="deleteInternship(${internship.id})">Delete</button>
        `;
        internshipList.appendChild(card);
    });
}

async function fetchRegistrations() {
    const response = await fetch('/api/registrations', {
        headers: {
            'Authorization': `Bearer ${user.token}`
        }
    });
    const registrations = await response.json();

    registrationList.innerHTML = '';

    registrations.forEach(registration => {
        const item = document.createElement('div');
        item.innerHTML = `
            <p><strong>Student:</strong> ${registration.user.name} (${registration.user.email})</p>
            <p><strong>Internship:</strong> ${registration.internship.title}</p>
        `;
        registrationList.appendChild(item);
    });
}

addInternshipForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const duration = document.getElementById('duration').value;
    const seats = document.getElementById('seats').value;

    const response = await fetch('/api/internships', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({ title, description, duration, seatsAvailable: seats })
    });

    if (response.ok) {
        fetchInternships();
        addInternshipForm.reset();
    } else {
        alert('Failed to add internship');
    }
});

async function editInternship(id) {
    // Edit logic will be added later
}

async function deleteInternship(id) {
    const response = await fetch(`/api/internships/${id}`, {
        method: 'DELETE',
        headers: {
            'Authorization': `Bearer ${user.token}`
        }
    });

    if (response.ok) {
        fetchInternships();
    } else {
        alert('Failed to delete internship');
    }
}

fetchInternships();
fetchRegistrations();
