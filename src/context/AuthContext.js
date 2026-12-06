
import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [loggedInUser, setLoggedInUser] = useState(null);

  // Register a new user
  const signup = (name, email, password) => {
    const cleanEmail = email.trim().toLowerCase();

    const existingUser = users.find(
      (user) => user.email === cleanEmail
    );

    if (existingUser) {
      return {
        success: false,
        message: "An account with this email already exists.",
      };
    }

    const newUser = {
      id: Date.now().toString(),
      name: name.trim(),
      email: cleanEmail,
      password,
    };

    setUsers((previousUsers) => [...previousUsers, newUser]);

    return {
      success: true,
      message: "Account created successfully!",
    };
  };

  // Login an existing user
  const login = (email, password) => {
    const cleanEmail = email.trim().toLowerCase();

    const user = users.find(
      (item) =>
        item.email === cleanEmail &&
        item.password === password
    );

    if (!user) {
      return {
        success: false,
        message: "Invalid email or password.",
      };
    }

    setLoggedInUser(user);

    return {
      success: true,
      message: "Login successful!",
    };
  };

  // Logout current user
  const logout = () => {
    setLoggedInUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        users,
        loggedInUser,
        signup,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to access authentication
export const useAuth = () => {
  return useContext(AuthContext);
};
