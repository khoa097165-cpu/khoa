document.addEventListener("DOMContentLoaded", () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
  
    // Đăng ký
    const regForm = document.getElementById("registerForm");
    if (regForm) {
      regForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("regName").value.trim();
        const email = document.getElementById("regEmail").value.trim();
        const password = document.getElementById("regPassword").value;
  
        if (users.find((u) => u.email === email)) {
          alert("Email đã được sử dụng!");
          return;
        }
  
        users.push({ name, email, password });
        localStorage.setItem("users", JSON.stringify(users));
        alert("Đăng ký thành công! Hãy đăng nhập.");
        window.location.href = "login.html";
      });
    }
  
    // Đăng nhập
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;
  
        const user = users.find((u) => u.email === email && u.password === password);
        if (!user) {
          alert("Sai email hoặc mật khẩu!");
          return;
        }
  
        localStorage.setItem("currentUser", JSON.stringify(user));
        alert(`Chào mừng, ${user.name}!`);
        window.location.href = "index.html";
      });
    }
  });
  