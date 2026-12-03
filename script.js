// typing script
  const words = ["Hot Tourist Spots", "Trending Destinations", "Travel Plans"];
  const textElement = document.getElementById("typing-text");

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function type() {
    const currentWord = words[wordIndex];

    if (!deleting) {
      textElement.textContent = currentWord.slice(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentWord.length) {
        deleting = true;
        setTimeout(type, 1200); // pause after word finishes
        return;
      }
    } else {
      textElement.textContent = currentWord.slice(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }

    setTimeout(type, deleting ? 70 : 130);
  }

  type();
// plans section

  const plans = [];

  const form = document.getElementById("plan-form");
  const plansList = document.getElementById("plans-list");
  const search = document.getElementById("search");
  const filterDate = document.getElementById("filter-date");
  const maxBudget = document.getElementById("max-budget");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    plans.push({
      destination: document.getElementById("destination").value,
      date: document.getElementById("travel-date").value,
      budget: Number(document.getElementById("budget").value),
      hotel: document.getElementById("hotel").value
    });

    form.reset();
    displayPlans();
  });

  function displayPlans() {
    const searchText = search.value.toLowerCase();
    const chosenDate = filterDate.value;
    const budgetLimit = Number(maxBudget.value);

    const filteredPlans = plans.filter((plan) => {
      const matchesSearch =
        plan.destination.toLowerCase().includes(searchText) ||
        plan.hotel.toLowerCase().includes(searchText);

      const matchesDate = !chosenDate || plan.date === chosenDate;
      const matchesBudget = !budgetLimit || plan.budget <= budgetLimit;

      return matchesSearch && matchesDate && matchesBudget;
    });

    plansList.innerHTML = filteredPlans.map((plan) => `
      <article class="plan-card">
        <h3>${plan.destination}</h3>
        <p><strong>Date:</strong> ${plan.date}</p>
        <p><strong>Hotel:</strong> ${plan.hotel}</p>
        <p><strong>Budget:</strong> ₹${plan.budget.toLocaleString()}</p>
      </article>
    `).join("");
  }

  search.addEventListener("input", displayPlans);
  filterDate.addEventListener("change", displayPlans);
  maxBudget.addEventListener("input", displayPlans);
  // registration

  const registerForm = document.getElementById("register-form");
  const loginForm = document.getElementById("login-form");
  const authTitle = document.getElementById("auth-title");
  const authMessage = document.getElementById("auth-message");
  const showLogin = document.getElementById("show-login");
  const showRegister = document.getElementById("show-register");
  const userPanel = document.getElementById("user-panel");
  const userName = document.getElementById("user-name");

  function showLoggedInUser() {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

    if (loggedInUser) {
      userName.textContent = loggedInUser.name;
      userPanel.hidden = false;
      registerForm.hidden = true;
      loginForm.hidden = true;
      showLogin.hidden = true;
      showRegister.hidden = true;
      authTitle.textContent = "Your Account";
    }
  }

  showLogin.addEventListener("click", () => {
    registerForm.hidden = true;
    loginForm.hidden = false;
    showLogin.hidden = true;
    showRegister.hidden = false;
    authTitle.textContent = "Login";
    authMessage.textContent = "";
  });

  showRegister.addEventListener("click", () => {
    registerForm.hidden = false;
    loginForm.hidden = true;
    showLogin.hidden = false;
    showRegister.hidden = true;
    authTitle.textContent = "Create Account";
    authMessage.textContent = "";
  });

  registerForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const user = {
      name: document.getElementById("register-name").value,
      email: document.getElementById("register-email").value,
      password: document.getElementById("register-password").value
    };

    localStorage.setItem("travelUser", JSON.stringify(user));
    authMessage.textContent = "Registration successful. Please log in.";
    registerForm.reset();
    showLogin.click();
  });

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const savedUser = JSON.parse(localStorage.getItem("travelUser"));
    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;

    if (savedUser && savedUser.email === email && savedUser.password === password) {
      localStorage.setItem("loggedInUser", JSON.stringify(savedUser));
      loginForm.reset();
      showLoggedInUser();
    } else {
      authMessage.textContent = "Incorrect email or password.";
    }
  });

  document.getElementById("logout-btn").addEventListener("click", () => {
    localStorage.removeItem("loggedInUser");
    userPanel.hidden = true;
    registerForm.hidden = false;
    showLogin.hidden = false;
    authTitle.textContent = "Create Account";
  });

  showLoggedInUser();