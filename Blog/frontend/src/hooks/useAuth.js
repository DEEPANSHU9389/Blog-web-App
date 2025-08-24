import { useDispatch, useSelector } from 'react-redux';
import {
  loginUser,
  registerUser,
  loadProfile,
  logout as logoutAction,
} from '../features/auth/authSlice';

export default function useAuth() {
  const dispatch = useDispatch();
  const { user, token, isLoading, error } = useSelector((state) => state.auth);

  const login = (credentials) => dispatch(loginUser(credentials));
  const register = (userData) => dispatch(registerUser(userData));
  const loadUser = () => dispatch(loadProfile());
  const logout = () => dispatch(logoutAction());

  return {
    user,
    token,
    isLoading,
    error,
    login,
    register,
    loadUser,
    logout,
  };
}
