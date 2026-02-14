// Mock Data for Doctors
const doctorsData = [
    { name: "Dr. Sandeep Mane", specialty: "General Physician", location: "Palus, Maharashtra", exp: "15 Years" },
    { name: "Dr. Vinay Deshmukh", specialty: "Cardiologist", location: "Sangli, Maharashtra", exp: "12 Years" },
    { name: "Dr. Swati Kulkarni", specialty: "Pediatrician", location: "Kolhapur, Maharashtra", exp: "10 Years" },
    { name: "Dr. Rajesh Patil", specialty: "Dermatologist", location: "Pune, Maharashtra", exp: "8 Years" },
    { name: "Dr. Anjali Pawar", specialty: "Gynecologist", location: "Mumbai, Maharashtra", exp: "14 Years" },
    { name: "Dr. Deepak Shinde", specialty: "Orthopedic", location: "Palus, Maharashtra", exp: "18 Years" },
    { name: "Dr. Meena Thorat", specialty: "Neurologist", location: "Sangli, Maharashtra", exp: "9 Years" },
    { name: "Dr. Pravin More", specialty: "ENT Specialist", location: "Kolhapur, Maharashtra", exp: "7 Years" }
];

// Initialize Appointments from LocalStorage
let appointments = JSON.parse(localStorage.getItem('academic_appointments')) || [
    { id: 1, name: "Soham Jadhav", blood: "O+", dob: "1998-05-12", gender: "male", phone: "9876543210", reason: "Routine Checkup", doctor: "Dr. Sandeep Mane", date: "2026-02-11", status: "Pending" }
];

// --- Custom Notification System ---
function notify(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let icon = 'fa-circle-check';
    if (type === 'error') icon = 'fa-circle-xmark';
    if (type === 'info') icon = 'fa-circle-info';

    toast.innerHTML = `
        <i class="fa-solid ${icon}"></i>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    // Auto remove after 3 seconds
    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Navigation Logic
function showView(viewId) {
    const views = ['landing-view', 'patient-dashboard', 'doctor-dashboard', 'admin-dashboard'];
    views.forEach(v => document.getElementById(v).classList.add('hidden'));
    document.getElementById(viewId).classList.remove('hidden');
}

function showSubView(subViewId) {
    const subViews = ['patient-home', 'patient-book', 'patient-records'];
    subViews.forEach(sv => document.getElementById(sv).classList.add('hidden'));
    document.getElementById(subViewId).classList.remove('hidden');

    const links = document.querySelectorAll('.sidebar-menu li');
    links.forEach(l => l.classList.remove('active'));
}

// Login Logic
document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('username').value.trim();
    const pass = document.getElementById('password').value.trim();
    const role = document.getElementById('role').value;

    if (role === 'patient' && user === 'Patient' && pass === 'Patient123') {
        showView('patient-dashboard');
        loadDoctors();
        notify('Welcome back, Patient!', 'success');
    } else if (role === 'doctor' && user === 'Doctor' && pass === 'Doctor123') {
        showView('doctor-dashboard');
        loadDoctorAppointments();
        notify('Welcome, Dr. Mane!', 'success');
    } else if (role === 'admin' && user === 'Admin' && pass === 'Admin123') {
        showView('admin-dashboard');
        notify('Systems Online. Welcome Admin.', 'info');
    } else {
        notify('Invalid Credentials. Access Denied.', 'error');
    }
});

function logout() {
    // Replaced confirm with native but simplified logic for this demo
    if (confirm("Logout from the demo?")) {
        window.location.reload();
    }
}

// Patient View: Load Doctors
function loadDoctors() {
    const container = document.getElementById('doctor-list-container');
    container.innerHTML = doctorsData.map(doc => `
        <div class="doctor-card">
            <h4>${doc.name}</h4>
            <p style="font-size: 0.85rem; color: var(--primary); font-weight:600;">${doc.specialty}</p>
            <p class="location"><i class="fa-solid fa-location-dot"></i> ${doc.location}</p>
            <p class="text-muted" style="font-size: 0.8rem; margin-bottom: 15px;">Experience: ${doc.exp}</p>
            <button class="btn btn-primary" style="width: 100%; padding: 8px; font-size: 0.8rem;" onclick="openBookingModal('${doc.name}')">Book Appointment</button>
        </div>
    `).join('');
}

// Appointment Logic (Patient)
function openBookingModal(docName) {
    document.getElementById('selected-doctor-name').value = docName;
    document.getElementById('booking-modal-title').innerText = `Book with ${docName}`;
    document.getElementById('booking-modal').style.display = 'flex';
}

document.getElementById('appointment-form').addEventListener('submit', (e) => {
    e.preventDefault();

    const newApt = {
        id: Date.now(),
        name: document.getElementById('apt-name').value,
        blood: document.getElementById('apt-blood').value,
        dob: document.getElementById('apt-dob').value,
        gender: document.getElementById('apt-gender').value,
        phone: document.getElementById('apt-phone').value,
        reason: document.getElementById('apt-reason').value,
        doctor: document.getElementById('selected-doctor-name').value,
        date: new Date().toISOString().split('T')[0],
        status: "Pending"
    };

    appointments.push(newApt);
    localStorage.setItem('academic_appointments', JSON.stringify(appointments));

    notify(`Appointment Request Sent to ${newApt.doctor}!`, 'success');
    document.getElementById('booking-modal').style.display = 'none';
    document.getElementById('appointment-form').reset();
});

// Doctor View: Load Appointments
function loadDoctorAppointments() {
    const tbody = document.getElementById('doctor-appointments-tbody');
    tbody.innerHTML = appointments.map(apt => `
        <tr>
            <td>
                <b>${apt.name}</b><br>
                <small>${apt.gender.toUpperCase()} | Blood: ${apt.blood} | DOB: ${apt.dob}</small><br>
                <small>Mob: ${apt.phone}</small>
            </td>
            <td>${apt.date}</td>
            <td style="max-width: 200px;">${apt.reason}</td>
            <td>
                <button class="badge badge-success" style="border:none; cursor:pointer;" onclick="updateAptStatus(${apt.id}, 'Approved')">Approve</button>
                <button class="badge badge-danger" style="border:none; cursor:pointer; margin-left:5px;" onclick="updateAptStatus(${apt.id}, 'Rejected')">Reject</button>
            </td>
        </tr>
    `).join('');
}

function updateAptStatus(id, status) {
    appointments = appointments.map(a => a.id === id ? { ...a, status: status } : a);
    localStorage.setItem('academic_appointments', JSON.stringify(appointments));
    notify(`Appointment ${status}`, status === 'Approved' ? 'success' : 'error');
    loadDoctorAppointments();
}

// Modal handling
window.onclick = function (event) {
    const uploadModal = document.getElementById('upload-modal');
    const bookModal = document.getElementById('booking-modal');
    if (event.target == uploadModal) uploadModal.style.display = "none";
    if (event.target == bookModal) bookModal.style.display = "none";
}
