

import { createContext } from 'react';

const AuthContext = createContext({
  user: null,
  login: () => {},
  register: () => {},
  logout: () => {},
  updateUser: () => {},
  error: null,
  clearError: () => {},
  loading: true,
  isAuthenticated: false
});

export default AuthContext;