import React, { createContext, useState, useContext, useCallback } from 'react';

const AuthContext = createContext();

/**
 * PATRÓN OBSERVER IMPLEMENTADO EN AUTHCONTEXT
 * 
 * El AuthContext implementa el patrón Observer de la siguiente manera:
 * 
 * 1. SUJETO (Subject): AuthProvider es el sujeto que mantiene el estado del usuario
 * 2. OBSERVADORES (Observers): Todos los componentes que usan useAuth() son observadores
 * 3. NOTIFICACIÓN: Cuando el estado cambia, React automáticamente re-renderiza todos los observadores
 * 
 * Ventajas de esta implementación:
 * - Bajo acoplamiento: Los componentes no necesitan conocer la implementación interna
 * - Fácil agregar/remover observadores: Solo usar useAuth() en cualquier componente
 * - Actualizaciones automáticas: React maneja las notificaciones
 */

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Método para notificar a todos los observadores del cambio de estado
  const notifyObservers = useCallback((newUser) => {
    // React Context automáticamente notifica a todos los componentes suscritos
    // que usan useAuth() cuando el estado cambia
    console.log('[AuthContext] Notificando cambio de estado a observadores:', newUser ? 'Usuario logueado' : 'Usuario deslogueado');
  }, []);

  const login = useCallback((userData) => {
    setIsLoading(true);
    setError(null);
    
    // Simular operación asíncrona
    setTimeout(() => {
      setUser(userData);
      setIsLoading(false);
      notifyObservers(userData);
    }, 500);
  }, [notifyObservers]);

  const logout = useCallback(() => {
    setIsLoading(true);
    
    // Simular operación asíncrona
    setTimeout(() => {
      setUser(null);
      setIsLoading(false);
      setError(null);
      notifyObservers(null);
    }, 300);
  }, [notifyObservers]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Convertimos 'user' a un booleano: si user no es null, isAuthenticated es true.
  const isAuthenticated = !!user;

  // Valor del contexto que será observado por todos los componentes
  const contextValue = {
    // Estado observable
    isAuthenticated,
    user,
    isLoading,
    error,
    
    // Métodos para modificar el estado (notifican automáticamente a observadores)
    login,
    logout,
    clearError
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}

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