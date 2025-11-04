// ====== LOGIN / SIGNUP PAGE LOGIC ======

// Toggle between Login & Signup forms
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const showSignup = document.getElementById("showSignup");
const showLogin = document.getElementById("showLogin");

// Switch to Signup form
showSignup.addEventListener("click", (e) => {
  e.preventDefault();
  loginForm.classList.remove("active");
  signupForm.classList.add("active");
});

// Switch to Login form
showLogin.addEventListener("click", (e) => {
  e.preventDefault();
  signupForm.classList.remove("active");
  loginForm.classList.add("active");
});

// ====== LOCALSTORAGE-BASED AUTH SYSTEM ======

// Handle Signup
signupForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value.trim();

  if (!name || !email || !password) {
    alert("⚠️ Please fill all fields.");
    return;
  }

  const users = JSON.parse(localStorage.getItem("farmUsers")) || [];

  if (users.find((u) => u.email === email)) {
    alert("⚠️ Email already registered!");
    return;
  }

  users.push({ name, email, password });
  localStorage.setItem("farmUsers", JSON.stringify(users));
  alert("✅ Account created successfully! Please log in now.");
  signupForm.reset();
  showLogin.click();
});

// Handle Login
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  const users = JSON.parse(localStorage.getItem("farmUsers")) || [];
  const foundUser = users.find(
    (u) => u.email === email && u.password === password
  );

  if (foundUser) {
    alert(`🌾 Welcome back, ${foundUser.name}!`);
    localStorage.setItem("activeUser", JSON.stringify(foundUser));

    // Redirect to farmer dashboard
    window.location.href = "farmer-dashboard.html";
  } else {
    alert("❌ Invalid email or password. Try again.");
  }
});

// ====== DIRECT LOGIN BUTTON (if any) ======
// This part handles a separate "Login" button (if your page has #loginBtn)
const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {
  loginBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const username = document.getElementById("username")?.value;
    const password = document.getElementById("password")?.value;

    if (username && password) {
      localStorage.setItem("activeUser", username);
      alert("✅ Login successful! Redirecting...");
      window.location.href = "farmer-dashboard.html";
    } else {
      alert("⚠️ Please enter valid credentials.");
    }
  });
}
