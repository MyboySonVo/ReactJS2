// utils/auth.js

// Lưu danh sách user trong localStorage
export const getUsers = () => {
  return JSON.parse(localStorage.getItem("users") || "[]");
};

export const saveUser = (user) => {
  const users = getUsers();
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
};

export const findUser = (email, password) => {
  const users = getUsers();
  return users.find((u) => u.email === email && u.password === password);
};

export const setCurrentUser = (email) => {
  localStorage.setItem("currentUser", email);
};

export const getCurrentUser = () => {
  return localStorage.getItem("currentUser");
};

export const logout = () => {
  localStorage.removeItem("currentUser");
};
