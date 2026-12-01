const API_URL = 'http://localhost:3000/api'; // Adjust if backend runs on another port
if (localStorage.getItem('token')) {
  
  window.location.replace('index.html');
}
document.getElementById('showRegister').addEventListener('click', () => {
  document.querySelector('.card.shadow').classList.add('d-none');
  document.getElementById('registerCard').classList.remove('d-none');
});


document.getElementById('showLogin').addEventListener('click', () => {
  document.querySelector('.card.shadow').classList.remove('d-none');
  document.getElementById('registerCard').classList.add('d-none');
});

// Handle login
document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  console.log(email);
console.log(password);
  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();

    if (res.ok) {
      localStorage.setItem('token', data.token);
       localStorage.setItem('name', data.name);
   
      alert('Login successful!');
      window.location.href = 'index.html';
    } else {
      alert(data.error || 'Login failed!');
    }
  } catch (err) {
    console.error(err);
    alert('Something went wrong!');
  }
});

// Handle register
document.getElementById('registerForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const firstName = document.getElementById('regFirstName').value;
  const lastName = document.getElementById('regLastName').value;
  const email = document.getElementById('regEmail').value;
  const password = document.getElementById('regPassword').value;
  const confirmPassword = document.getElementById('regConfirmPassword').value;

  if (password !== confirmPassword) {
    alert('Passwords do not match!');
    return;
  }

  try {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ firstName, lastName, email, password }),
    });
    const data = await res.json();

    if (res.ok) {
      alert('Account created successfully! Please login.');
      document.querySelector('.card.shadow').classList.remove('d-none');
      document.getElementById('registerCard').classList.add('d-none');
    } else {
      
      alert(data.error || 'Registration failed!');
    }
  } catch (err) {
    console.error(err);
    alert('Something went wrong!');
  }
});
