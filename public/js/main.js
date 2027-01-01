const API_URL = '/api/students';

function authHeaders(extra = {}) {
  return {
    Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
    ...extra
  };
}

const studentForm = document.getElementById('studentForm');
const studentIdInput = document.getElementById('studentId');
const nameInput = document.getElementById('name');
const rollNumberInput = document.getElementById('rollNumber');
const emailInput = document.getElementById('email');
const courseInput = document.getElementById('course');

const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const searchInput = document.getElementById('searchInput');
const tableBody = document.getElementById('studentTableBody');
const messageBox = document.getElementById('messageBox');

let messageTimeout = null;
let currentStudents = [];

function showMessage(text, type = 'success') {
  clearTimeout(messageTimeout);
  messageBox.textContent = text;
  messageBox.className = `message ${type}`;
  messageTimeout = setTimeout(() => {
    messageBox.classList.add('hidden');
  }, 4000);
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));
}

async function fetchStudents(query = '') {
  try {
    const url = query ? `${API_URL}?search=${encodeURIComponent(query)}` : API_URL;
    const res = await fetch(url, { headers: authHeaders() });
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || 'Failed to fetch students');
    }

    currentStudents = data;
    renderTable(currentStudents);
  } catch (error) {
    tableBody.innerHTML = `<tr><td colspan="5" class="empty-state">Error loading students: ${escapeHtml(error.message)}</td></tr>`;
  }
}

function renderTable(students) {
  if (!students.length) {
    tableBody.innerHTML = `<tr><td colspan="5" class="empty-state">No students found.</td></tr>`;
    return;
  }

  tableBody.innerHTML = students.map((student) => `
    <tr>
      <td><strong>${escapeHtml(student.rollNumber)}</strong></td>
      <td>${escapeHtml(student.name)}</td>
      <td>${escapeHtml(student.email)}</td>
      <td>${escapeHtml(student.course)}</td>
      <td class="actions-cell">
        <button type="button" class="btn btn-edit" data-action="edit" data-id="${escapeHtml(student._id)}">Edit</button>
        <button type="button" class="btn btn-delete" data-action="delete" data-id="${escapeHtml(student._id)}">Delete</button>
      </td>
    </tr>
  `).join('');
}

studentForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const id = studentIdInput.value;
  const payload = {
    name: nameInput.value.trim(),
    rollNumber: rollNumberInput.value.trim(),
    email: emailInput.value.trim(),
    course: courseInput.value.trim()
  };

  if (!payload.name || !payload.rollNumber || !payload.email || !payload.course) {
    showMessage('Please fill in all fields.', 'error');
    return;
  }

  try {
    const res = await fetch(id ? `${API_URL}/${id}` : API_URL, {
      method: id ? 'PUT' : 'POST',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || 'Operation failed');
    }

    showMessage(id ? 'Student updated successfully!' : 'Student added successfully!', 'success');
    resetForm();
    fetchStudents(searchInput.value.trim());
  } catch (error) {
    showMessage(error.message, 'error');
  }
});

tableBody.addEventListener('click', async (e) => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;

  const { action, id } = btn.dataset;

  if (action === 'edit') {
    const student = currentStudents.find((s) => s._id === id);
    if (!student) return;

    studentIdInput.value = student._id;
    nameInput.value = student.name;
    rollNumberInput.value = student.rollNumber;
    emailInput.value = student.email;
    courseInput.value = student.course;

    formTitle.textContent = 'Edit Student';
    submitBtn.textContent = 'Update Student';
    cancelBtn.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (action === 'delete') {
    if (!confirm('Are you sure you want to delete this student?')) return;

    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE', headers: authHeaders() });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Failed to delete student');
      }

      if (studentIdInput.value === id) {
        resetForm();
      }

      showMessage('Student deleted successfully!', 'success');
      fetchStudents(searchInput.value.trim());
    } catch (error) {
      showMessage(error.message, 'error');
    }
  }
});

function resetForm() {
  studentForm.reset();
  studentIdInput.value = '';
  formTitle.textContent = 'Add New Student';
  submitBtn.textContent = 'Add Student';
  cancelBtn.classList.add('hidden');
}

cancelBtn.addEventListener('click', resetForm);

searchInput.addEventListener('input', (e) => {
  fetchStudents(e.target.value.trim());
});

const logoutBtn = document.getElementById('logoutBtn');
const adminName = document.getElementById('adminName');

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.replace('/login');
}

logoutBtn.addEventListener('click', logout);

// Require an authenticated admin before loading the student directory
async function initAdminDashboard() {
  const token = localStorage.getItem('token');
  if (!token) {
    window.location.replace('/login');
    return;
  }

  try {
    const res = await fetch('/api/auth/me', {
      headers: authHeaders()
    });
    const data = await res.json();

    if (res.status === 401) {
      logout();
      return;
    }
    if (!res.ok || data.user.role !== 'admin') {
      window.location.replace('/student');
      return;
    }

    adminName.textContent = data.user.fullName;
    fetchStudents();
  } catch (error) {
    logout();
  }
}

initAdminDashboard();