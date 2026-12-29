const STORAGE_KEY = 'sms_students_data';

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

// --- LocalStorage Helpers ---
function getStoredStudents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveStudents(students) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

// Seed 2 sample records on very first visit so the table isn't empty
if (localStorage.getItem(STORAGE_KEY) === null) {
  saveStudents([
    {
      _id: 'sample-1',
      name: 'Aarav Nair',
      rollNumber: 'CS2026-001',
      email: 'aarav.nair@example.com',
      course: 'B.Tech Computer Science',
      createdAt: new Date().toISOString()
    },
    {
      _id: 'sample-2',
      name: 'Meera Menon',
      rollNumber: 'CS2026-002',
      email: 'meera.menon@example.com',
      course: 'B.Sc Data Science',
      createdAt: new Date().toISOString()
    }
  ]);
}

// --- UI Helpers ---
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

// --- Core CRUD Logic ---
function fetchStudents(query = '') {
  const students = getStoredStudents();
  const normalizedQuery = query.toLowerCase();

  const filtered = normalizedQuery
    ? students.filter((s) =>
        s.name.toLowerCase().includes(normalizedQuery) ||
        s.rollNumber.toLowerCase().includes(normalizedQuery)
      )
    : students;

  renderTable(filtered);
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

// Handle Add / Edit Form Submission
studentForm.addEventListener('submit', (e) => {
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

  const students = getStoredStudents();

  // Enforce unique rollNumber and email (just like MongoDB will)
  const duplicateRoll = students.find(
    (s) => s.rollNumber.toLowerCase() === payload.rollNumber.toLowerCase() && s._id !== id
  );
  if (duplicateRoll) {
    showMessage(`Roll Number "${payload.rollNumber}" already exists.`, 'error');
    return;
  }

  const duplicateEmail = students.find(
    (s) => s.email.toLowerCase() === payload.email.toLowerCase() && s._id !== id
  );
  if (duplicateEmail) {
    showMessage(`Email "${payload.email}" is already registered.`, 'error');
    return;
  }

  if (id) {
    // Update existing student
    const index = students.findIndex((s) => s._id === id);
    if (index === -1) {
      showMessage('Student not found.', 'error');
      return;
    }
    students[index] = { ...students[index], ...payload };
    saveStudents(students);
    showMessage('Student updated successfully!', 'success');
  } else {
    // Create new student
    const newStudent = {
      _id: `stu-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      ...payload,
      createdAt: new Date().toISOString()
    };
    students.unshift(newStudent);
    saveStudents(students);
    showMessage('Student added successfully!', 'success');
  }

  resetForm();
  fetchStudents(searchInput.value.trim());
});

// Event delegation for Edit and Delete buttons
tableBody.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;

  const { action, id } = btn.dataset;
  const students = getStoredStudents();

  if (action === 'edit') {
    const student = students.find((s) => s._id === id);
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
    const updated = students.filter((s) => s._id !== id);
    saveStudents(updated);

    // If the user deleted the student currently being edited, reset the form
    if (studentIdInput.value === id) {
      resetForm();
    }

    showMessage('Student deleted successfully!', 'success');
    fetchStudents(searchInput.value.trim());
  }
});

// Reset form to Add mode
function resetForm() {
  studentForm.reset();
  studentIdInput.value = '';
  formTitle.textContent = 'Add New Student';
  submitBtn.textContent = 'Add Student';
  cancelBtn.classList.add('hidden');
}

cancelBtn.addEventListener('click', resetForm);

// Live search listener
searchInput.addEventListener('input', (e) => {
  fetchStudents(e.target.value.trim());
});

// Initial load
fetchStudents();