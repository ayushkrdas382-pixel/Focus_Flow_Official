const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

const signupForm = document.getElementById('signupForm');
const signinForm = document.getElementById('signinForm');
const signupMsg = document.getElementById('signupMsg');
const signinMsg = document.getElementById('signinMsg');

registerBtn.addEventListener('click', () => {
    container.classList.add("active");
});

loginBtn.addEventListener('click', () => {
    container.classList.remove("active");
});

// Store user info in localStorage (frontend-only)
function setAuth(user){
  localStorage.setItem('currentUser', JSON.stringify(user));
  localStorage.setItem('isLoggedIn', 'true');
}

function getStoredUser(email) {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  return users.find(u => u.email === email);
}

function saveUser(user) {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  if (!users.find(u => u.email === user.email)) {
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
  }
}

signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  signupMsg.textContent = '';
  
  const name = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim().toLowerCase();
  const password = document.getElementById('signupPassword').value;
  
  if(!name || !email || !password){
    signupMsg.textContent = 'Please fill all fields';
    signupMsg.className = 'form-msg error';
    return;
  }
  
  if(password.length < 6){
    signupMsg.textContent = 'Password must be at least 6 characters';
    signupMsg.className = 'form-msg error';
    return;
  }
  
  // Check if user already exists
  if(getStoredUser(email)){
    signupMsg.textContent = 'User already exists with this email';
    signupMsg.className = 'form-msg error';
    return;
  }
  
  // Save new user
  const newUser = { name, email, password };
  saveUser(newUser);
  setAuth(newUser);
  
  signupMsg.textContent = 'Registered and signed in successfully!';
  signupMsg.className = 'form-msg success';
  signupForm.reset();
  
  // redirect to dashboard
  setTimeout(() => window.location.href = 'dashboard.html', 600);
});

signinForm.addEventListener('submit', (e) => {
  e.preventDefault();
  signinMsg.textContent = '';
  
  const email = document.getElementById('signinEmail').value.trim().toLowerCase();
  const password = document.getElementById('signinPassword').value;
  
  if(!email || !password){
    signinMsg.textContent = 'Please fill all fields';
    signinMsg.className = 'form-msg error';
    return;
  }
  
  // Find and verify user
  const user = getStoredUser(email);
  if(!user || user.password !== password){
    signinMsg.textContent = 'Invalid email or password';
    signinMsg.className = 'form-msg error';
    return;
  }
  
  setAuth(user);
  signinMsg.textContent = 'Signed in successfully!';
  signinMsg.className = 'form-msg success';
  
  // redirect to dashboard
  setTimeout(() => window.location.href = 'dashboard.html', 600);
});