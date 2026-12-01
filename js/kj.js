document.addEventListener('DOMContentLoaded', () => {
  const token = localStorage.getItem('token');
  const name = localStorage.getItem('name');
  const authArea = document.getElementById('auth-area');

  if (!authArea) return; // Skip pages without auth-area

  if (token && name) {
    // Show name + logout
    authArea.innerHTML = `
      <span class="text-white me-3">Welcome, <strong>${name}</strong></span>
      <button class="btn btn-outline-light" id="logoutBtn">
        <i class="fas fa-sign-out-alt me-1"></i>Logout
      </button>
    `;

    document.getElementById('logoutBtn').addEventListener('click', () => {
      localStorage.removeItem('token');
      localStorage.removeItem('name');
      window.location.replace('index.html');
    });
  } else {
    // Show login button
    authArea.innerHTML = `
      <a href="login.html" class="btn btn-light">
        <i class="fas fa-user me-1"></i>Login
      </a>
    `;
  }
});
