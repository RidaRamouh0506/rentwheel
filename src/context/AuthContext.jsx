import React, { createContext, useState, useEffect } from "react";

// Création du contexte
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Charger l’utilisateur depuis localStorage si déjà connecté
  useEffect(() => {
    const savedUser = localStorage.getItem("rentwheel_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);
  const updateUser = (updatedData) => {
  const savedUsers = JSON.parse(localStorage.getItem("rentwheel_users")) || [];
  const updatedUsers = savedUsers.map((u) =>
    u.email === user.email ? { ...u, ...updatedData } : u
  );

  localStorage.setItem("rentwheel_users", JSON.stringify(updatedUsers));
  const newUser = { ...user, ...updatedData };
  localStorage.setItem("rentwheel_user", JSON.stringify(newUser));
  setUser(newUser);
};

  // Fonction pour connexion
  const login = (email, password) => {
    const savedUsers = JSON.parse(localStorage.getItem("rentwheel_users")) || [];
    const existingUser = savedUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (existingUser) {
      setUser(existingUser);
      localStorage.setItem("rentwheel_user", JSON.stringify(existingUser));
      return { success: true };
    }
    return { success: false, message: "Invalid email or password" };
  };

  // Fonction pour inscription
  const signup = (name, email, password) => {
    const savedUsers = JSON.parse(localStorage.getItem("rentwheel_users")) || [];
    const exists = savedUsers.find((u) => u.email === email);

    if (exists) {
      return { success: false, message: "Email already registered" };
    }

    const newUser = { name, email, password };
    savedUsers.push(newUser);
    localStorage.setItem("rentwheel_users", JSON.stringify(savedUsers));
    localStorage.setItem("rentwheel_user", JSON.stringify(newUser));
    setUser(newUser);

    return { success: true };
  };

  // Déconnexion
  const logout = () => {
    setUser(null);
    localStorage.removeItem("rentwheel_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};
