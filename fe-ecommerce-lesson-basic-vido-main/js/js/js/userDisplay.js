document.addEventListener("DOMContentLoaded", () => {
    const userInfo = document.getElementById("userInfo");
    if (!userInfo) return;
  
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  
    if (currentUser) {
      userInfo.innerHTML = `
        <span>Xin chào, <strong>${currentUser.name}</strong> 👋</span>
        | <a href="#" id="logoutBtn">Đăng xuất</a>
      `;
  
      const logoutBtn = document.getElementById("logoutBtn");
      logoutBtn.addEventListener("click", (e) => {
        e.preventDefault();
        localStorage.removeItem("currentUser");
        alert("Bạn đã đăng xuất!");
        window.location.href = "login.html";
      });
    } else {
      userInfo.innerHTML = `
        <a href="login.html">Đăng nhập</a> / <a href="register.html">Đăng ký</a>
      `;
    }
  });
  