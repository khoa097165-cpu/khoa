// js/user.js
export function getCurrentUser() {
  return JSON.parse(localStorage.getItem('currentUser')) || null;
}

export function logout() {
  localStorage.removeItem('currentUser');
  location.reload();
}

export function registerUser(name, email, password) {
  const users = JSON.parse(localStorage.getItem('users')) || [];
  if (users.some(u => u.email === email)) {
    alert('Email đã tồn tại!');
    return false;
  }
  users.push({ name, email, password });
  localStorage.setItem('users', JSON.stringify(users));
  alert('Đăng ký thành công! Vui lòng đăng nhập.');
  window.location.href = 'dangnhap.html';
  return true;
}

export function loginUser(email, password) {
  const users = JSON.parse(localStorage.getItem('users')) || [];
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
    alert('Đăng nhập thành công!');
    window.location.href = 'index.html';
  } else {
    alert('Sai email hoặc mật khẩu!');
  }
}
