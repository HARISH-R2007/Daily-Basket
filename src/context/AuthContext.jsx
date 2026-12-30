import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [registeredUsers, setRegisteredUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const value = useMemo(() => ({
    currentUser,
    registerUser(details) {
      const email = details.email.trim().toLowerCase();
      if (registeredUsers.some(user => user.email === email)) return false;
      setRegisteredUsers(oldUsers => [...oldUsers, { ...details, email }]);
      setCurrentUser({ name: details.name, email });
      return true;
    },
    loginUser(email, password) {
      const user = registeredUsers.find(account =>
        account.email === email.trim().toLowerCase() && account.password === password
      );
      if (!user) return false;
      setCurrentUser({ name: user.name, email: user.email });
      return true;
    },
    logout() {
      setCurrentUser(null);
    }
  }), [currentUser, registeredUsers]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
