// src/context/UserContext.js
import { createContext, useContext } from "react";

export const UserContext = createContext({
  user: null,
  setUser: () => {},
  clearSession: () => {},
  ready: false,
});

// Hook para consumir el contexto
export const useUser = () => useContext(UserContext);
