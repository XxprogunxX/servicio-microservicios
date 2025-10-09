import { useContext } from 'react';
import { AuthContext } from './AuthContextDefinition';

/**
 * Hook personalizado para usar el contexto fácilmente
 * 
 * Este hook convierte cualquier componente en un OBSERVADOR del AuthContext.
 * Cuando el estado del usuario cambia, todos los componentes que usan este hook
 * se re-renderizarán automáticamente.
 */
export function useAuth() {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  
  return context;
}

/**
 * Hook adicional para componentes que solo necesitan saber si el usuario está autenticado
 * (optimización para evitar re-renders innecesarios)
 */
export function useAuthStatus() {
  const { isAuthenticated, isLoading } = useAuth();
  return { isAuthenticated, isLoading };
}

/**
 * Hook para componentes que necesitan información completa del usuario
 */
export function useUser() {
  const { user, isAuthenticated } = useAuth();
  return { user, isAuthenticated };
}
