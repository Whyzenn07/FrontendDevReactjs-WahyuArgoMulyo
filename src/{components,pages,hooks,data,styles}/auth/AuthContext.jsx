import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

// Akun yang valid (hardcoded untuk demo)
const VALID_USERS = [
  { username: "admin", password: "admin123", name: "Admin User" },
  { username: "user", password: "user123", name: "Demo User" },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(
    () => JSON.parse(localStorage.getItem("rapp_user")) || null,
  );

  const login = (username, password) => {
    const found = VALID_USERS.find(
      (u) => u.username === username && u.password === password,
    );
    if (!found) throw new Error("Username atau password salah");
    localStorage.setItem("rapp_user", JSON.stringify(found));
    setUser(found);
  };

  const logout = () => {
    localStorage.removeItem("rapp_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
