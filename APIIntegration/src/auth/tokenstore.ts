const KEY = "auth_token";
const ROLE = "auth_role";



export const tokenstore = {
  getToken(): string | null {
    return localStorage.getItem(KEY);
  },
  setToken(token: string) {
    localStorage.setItem(KEY, token);
  },
  clearToken() {
    localStorage.removeItem(KEY);
  },
  setRole(role: string | null) {
    if (role) localStorage.setItem(ROLE, role);
    else localStorage.removeItem(ROLE);
  },
  getRole(): string | null {
    return localStorage.getItem(ROLE);
  },
};
