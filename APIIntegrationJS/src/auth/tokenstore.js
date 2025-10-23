const KEY = "auth_token";
const ROLE = "auth_role";

export const tokenstore = {
  getToken() {
    return localStorage.getItem(KEY);
  },
  setToken(token) {
    localStorage.setItem(KEY, token);
  },
  clearToken() {
    localStorage.removeItem(KEY);
  },
  setRole(role) {
    if (role) localStorage.setItem(ROLE, role);
    else localStorage.removeItem(ROLE);
  },
  getRole() {
    return localStorage.getItem(ROLE);
  },
};
