import { createContext, useState } from "react";
import type { ReactNode } from "react";
type AuthContextType = {
  isAuthenticated: boolean;
  login: (name: string, password: string) => boolean;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAutenticated] = useState(false);

  const login = (name: string, password: string) => {
    if (name === "admin" && password === "password") {
      setIsAutenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAutenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
