import { mockUsers } from './mockData';

// Initialize localStorage if empty
export const initDataStore = () => {
  const existing = localStorage.getItem('wingate_users');
  if (!existing) {
    // Convert mockUsers object to array, or just store the object
    localStorage.setItem('wingate_users', JSON.stringify(mockUsers));
  }
};

export const getUsers = () => {
  initDataStore();
  const data = localStorage.getItem('wingate_users');
  return data ? JSON.parse(data) : {};
};

export const saveUser = (roleKey, userData) => {
  const users = getUsers();
  // Instead of overwriting the single role, we should probably store users by ID to support multiple users per role.
  // But to keep it simple and match the current mockData structure where it's { admin: {}, student: {} },
  // we will overwrite the specific role key for now, or add to it.
  // Actually, if we just want the new user to be able to log in, we can update the role object:
  users[roleKey] = userData;
  localStorage.setItem('wingate_users', JSON.stringify(users));
};

export const getUserByCredentials = (userId, password, role) => {
  const users = getUsers();
  // We check if the user exists in our local store
  // To support multiple users of the same role, a real app uses an array.
  // Since we use role keys right now (e.g. 'student', 'admin'), let's check all stored users
  // Wait, if users is { student: {id: 'S001'}, newStudent: {id: 'S002'} }
  const userList = Object.values(users);
  return userList.find(u => u.id === userId && u.password === password && u.role.toLowerCase() === role.toLowerCase());
};

export const setSessionUser = (user) => {
  sessionStorage.setItem('active_user', JSON.stringify(user));
};

export const getSessionUser = () => {
  const data = sessionStorage.getItem('active_user');
  return data ? JSON.parse(data) : null;
};

export const logoutUser = () => {
  sessionStorage.removeItem('active_user');
};

export const generateId = (role) => {
  const prefix = role.charAt(0).toUpperCase(); // A, P, T, S
  const randomNum = Math.floor(100 + Math.random() * 900); // 3 digit number
  return `${prefix}${randomNum}`;
};
