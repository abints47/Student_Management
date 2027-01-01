const logoutBtn = document.getElementById('logoutBtn');
const studentName = document.getElementById('studentName');
const profileName = document.getElementById('profileName');
const profileEmail = document.getElementById('profileEmail');
const roleBadge = document.getElementById('roleBadge');
const avatar = document.getElementById('avatar');
const detailsContainer = document.getElementById('detailsContainer');
const messageBox = document.getElementById('messageBox');

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.replace('/login');
}

function showError(message) {
  messageBox.textContent = message;
  messageBox.className = 'message error';
}

function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));
}

function renderDetails(profile) {
  if (!profile) {
    detailsContainer.innerHTML = `
      <p class="empty-state">
        No student record is linked to your account yet.
        Please contact the administrator to have your details added.
      </p>
    `;
    return;
  }

  const fields = [
    ['Full Name', profile.name],
    ['Roll Number', profile.rollNumber],
    ['Email Address', profile.email],
    ['Course', profile.course]
  ];

  detailsContainer.innerHTML = `
    <div class="detail-grid">
      ${fields.map(([label, value]) => `
        <div class="detail-item">
          <div class="detail-label">${escapeHtml(label)}</div>
          <div class="detail-value">${escapeHtml(value || '—')}</div>
        </div>
      `).join('')}
    </div>
  `;
}

async function initStudentDashboard() {
  const token = localStorage.getItem('token');
  if (!token) {
    window.location.replace('/login');
    return;
  }

  try {
    const res = await fetch('/api/auth/me', {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();

    if (res.status === 401) {
      logout();
      return;
    }
    if (!res.ok) {
      throw new Error(data.message || 'Failed to load profile.');
    }
    if (data.user.role === 'admin') {
      window.location.replace('/admin');
      return;
    }

    const { user, profile } = data;

    studentName.textContent = user.fullName;
    profileName.textContent = profile ? profile.name : user.fullName;
    profileEmail.textContent = user.email;
    roleBadge.textContent = user.role;
    avatar.textContent = (user.fullName || 'S').trim().charAt(0).toUpperCase();

    renderDetails(profile);
  } catch (error) {
    showError(error.message || 'Failed to load profile.');
  }
}

logoutBtn.addEventListener('click', logout);
initStudentDashboard();
