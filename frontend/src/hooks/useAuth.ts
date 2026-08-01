import { useShop } from './useShop';

export function useAuth() {
  const { navigate, setToken, setCartItems } = useShop();

  const logout = () => {
    // Clear tokens and persistency keys
    localStorage.removeItem('token');
    setToken('');
    setCartItems({});
    
    // Send user back to authentication landing
    navigate('/login');
  };

  return {
    logout,
  };
}
