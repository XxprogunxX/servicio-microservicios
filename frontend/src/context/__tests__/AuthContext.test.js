import React from 'react';
import { render, screen, act, waitFor, fireEvent } from '@testing-library/react';
import { AuthProvider } from '../AuthContext';
import { useAuth, useAuthStatus, useUser } from '../useAuthHooks';

// Componente de prueba para usar AuthContext
const TestComponent = () => {
  const { isAuthenticated, user, login, logout, isLoading, error } = useAuth();
  
  return (
    <div>
      <div data-testid="auth-status">
        {isAuthenticated ? 'Authenticated' : 'Not Authenticated'}
      </div>
      <div data-testid="user-info">
        {user ? user.nombre : 'No User'}
      </div>
      <div data-testid="loading-status">
        {isLoading ? 'Loading' : 'Not Loading'}
      </div>
      <div data-testid="error-status">
        {error ? error : 'No Error'}
      </div>
      <button onClick={() => login({ nombre: 'Test User', matricula: '12345' })}>
        Login
      </button>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

// Componente de prueba para useAuthStatus
const AuthStatusComponent = () => {
  const { isAuthenticated, isLoading } = useAuthStatus();
  const { login } = useAuth();
  
  return (
    <div>
      <div data-testid="auth-status-only">{isAuthenticated ? 'Authenticated' : 'Not Authenticated'}</div>
      <div data-testid="loading-status-only">{isLoading ? 'Loading' : 'Not Loading'}</div>
      <button onClick={() => login({ nombre: 'Test User' })}>Login</button>
    </div>
  );
};

// Componente de prueba para useUser
const UserComponent = () => {
  const { user, isAuthenticated } = useUser();
  const { login } = useAuth();
  
  return (
    <div>
      <div data-testid="user-only">{user ? user.nombre : 'No User'}</div>
      <div data-testid="auth-only">{isAuthenticated ? 'Authenticated' : 'Not Authenticated'}</div>
      <button onClick={() => login({ nombre: 'Test User', matricula: '12345' })}>Login</button>
    </div>
  );
};

// Wrapper para renderizar con AuthProvider
const renderWithAuth = (component) => {
  return render(
    <AuthProvider>
      {component}
    </AuthProvider>
  );
};

describe('AuthContext - Patrón Observer', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Estado inicial', () => {
    test('debe inicializar con usuario no autenticado', () => {
      renderWithAuth(<TestComponent />);
      
      expect(screen.getByTestId('auth-status')).toHaveTextContent('Not Authenticated');
      expect(screen.getByTestId('user-info')).toHaveTextContent('No User');
      expect(screen.getByTestId('loading-status')).toHaveTextContent('Not Loading');
      expect(screen.getByTestId('error-status')).toHaveTextContent('No Error');
    });
  });

  describe('Login', () => {
    test('debe autenticar usuario correctamente', async () => {
      renderWithAuth(<TestComponent />);
      
      // Inicialmente no autenticado
      expect(screen.getByTestId('auth-status')).toHaveTextContent('Not Authenticated');
      
      // Hacer login (usar el primer botón)
      act(() => {
        fireEvent.click(screen.getAllByText('Login')[0]);
      });
      
      // Debe mostrar loading
      expect(screen.getByTestId('loading-status')).toHaveTextContent('Loading');
      
      // Esperar a que termine el login
      await waitFor(() => {
        expect(screen.getByTestId('auth-status')).toHaveTextContent('Authenticated');
        expect(screen.getByTestId('user-info')).toHaveTextContent('Test User');
        expect(screen.getByTestId('loading-status')).toHaveTextContent('Not Loading');
      }, { timeout: 1000 });
    });

    test('debe notificar a observadores cuando cambia el estado', async () => {
      const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
      
      renderWithAuth(<TestComponent />);
      
      act(() => {
        fireEvent.click(screen.getByText('Login'));
      });
      
      await waitFor(() => {
        expect(consoleSpy).toHaveBeenCalledWith(
          '[AuthContext] Notificando cambio de estado a observadores:',
          'Usuario logueado'
        );
      });
      
      consoleSpy.mockRestore();
    });
  });

  describe('Logout', () => {
    test('debe desautenticar usuario correctamente', async () => {
      renderWithAuth(<TestComponent />);
      
      // Hacer login primero
      act(() => {
        fireEvent.click(screen.getByText('Login'));
      });
      
      await waitFor(() => {
        expect(screen.getByTestId('auth-status')).toHaveTextContent('Authenticated');
      });
      
      // Hacer logout
      act(() => {
        fireEvent.click(screen.getByText('Logout'));
      });
      
      // Debe mostrar loading
      expect(screen.getByTestId('loading-status')).toHaveTextContent('Loading');
      
      // Esperar a que termine el logout
      await waitFor(() => {
        expect(screen.getByTestId('auth-status')).toHaveTextContent('Not Authenticated');
        expect(screen.getByTestId('user-info')).toHaveTextContent('No User');
        expect(screen.getByTestId('loading-status')).toHaveTextContent('Not Loading');
      }, { timeout: 1000 });
    });

    test('debe notificar a observadores cuando se hace logout', async () => {
      const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
      
      renderWithAuth(<TestComponent />);
      
      // Login primero
      act(() => {
        fireEvent.click(screen.getByText('Login'));
      });
      
      await waitFor(() => {
        expect(screen.getByTestId('auth-status')).toHaveTextContent('Authenticated');
      });
      
      // Logout
      act(() => {
        fireEvent.click(screen.getByText('Logout'));
      });
      
      await waitFor(() => {
        expect(consoleSpy).toHaveBeenCalledWith(
          '[AuthContext] Notificando cambio de estado a observadores:',
          'Usuario deslogueado'
        );
      });
      
      consoleSpy.mockRestore();
    });
  });

  describe('useAuthStatus hook', () => {
    test('debe proporcionar solo estado de autenticación y loading', async () => {
      renderWithAuth(<AuthStatusComponent />);
      
      expect(screen.getByTestId('auth-status-only')).toHaveTextContent('Not Authenticated');
      expect(screen.getByTestId('loading-status-only')).toHaveTextContent('Not Loading');
      
      // Simular login usando el componente de prueba
      act(() => {
        fireEvent.click(screen.getByText('Login'));
      });
      
      await waitFor(() => {
        expect(screen.getByTestId('auth-status-only')).toHaveTextContent('Authenticated');
      });
    });
  });

  describe('useUser hook', () => {
    test('debe proporcionar solo información del usuario', async () => {
      renderWithAuth(<UserComponent />);
      
      expect(screen.getByTestId('user-only')).toHaveTextContent('No User');
      expect(screen.getByTestId('auth-only')).toHaveTextContent('Not Authenticated');
      
      // Simular login
      act(() => {
        fireEvent.click(screen.getByText('Login'));
      });
      
      await waitFor(() => {
        expect(screen.getByTestId('user-only')).toHaveTextContent('Test User');
        expect(screen.getByTestId('auth-only')).toHaveTextContent('Authenticated');
      });
    });
  });

  describe('Múltiples observadores', () => {
    test('debe notificar a todos los componentes cuando cambia el estado', async () => {
      const MultipleObserversComponent = () => (
        <div>
          <TestComponent />
          <AuthStatusComponent />
          <UserComponent />
        </div>
      );
      
      renderWithAuth(<MultipleObserversComponent />);
      
      // Todos deben estar en estado inicial
      expect(screen.getAllByTestId('auth-status-only')[0]).toHaveTextContent('Not Authenticated');
      expect(screen.getAllByTestId('user-only')[0]).toHaveTextContent('No User');
      
      // Hacer login (usar el primer botón)
      act(() => {
        fireEvent.click(screen.getAllByText('Login')[0]);
      });
      
      // Todos deben actualizarse
      await waitFor(() => {
        expect(screen.getAllByTestId('auth-status-only')[0]).toHaveTextContent('Authenticated');
        expect(screen.getAllByTestId('user-only')[0]).toHaveTextContent('Test User');
      });
    });
  });

  describe('Manejo de errores', () => {
    test('debe lanzar error si useAuth se usa fuera de AuthProvider', () => {
      // Suprimir console.error para esta prueba
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      
      expect(() => {
        render(<TestComponent />);
      }).toThrow('useAuth debe ser usado dentro de un AuthProvider');
      
      consoleSpy.mockRestore();
    });
  });

  describe('clearError', () => {
    test('debe limpiar errores', () => {
      const ErrorTestComponent = () => {
        const { error, clearError, setError } = useAuth();
        
        return (
          <div>
            <div data-testid="error">{error || 'No Error'}</div>
            <button onClick={() => setError && setError('Test Error')}>Set Error</button>
            <button onClick={clearError}>Clear Error</button>
          </div>
        );
      };
      
      renderWithAuth(<ErrorTestComponent />);
      
      // Simular error usando el componente de prueba
      act(() => {
        fireEvent.click(screen.getByText('Set Error'));
      });
      
      // Limpiar error
      act(() => {
        fireEvent.click(screen.getByText('Clear Error'));
      });
      
      expect(screen.getByTestId('error')).toHaveTextContent('No Error');
    });
  });
});
