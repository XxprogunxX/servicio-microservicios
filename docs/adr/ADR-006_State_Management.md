# ADR-006: Gestión de Estado

## Estado
Aceptado

## Fecha
2025-01-08

## Contexto
El Sistema Escolar requiere una estrategia de gestión de estado que maneje:
- **Autenticación**: Estado del usuario logueado
- **Datos de usuario**: Información del perfil
- **Inscripciones**: Materias inscritas y disponibles
- **Pagos**: Historial y estado de pagos
- **UI State**: Modales, loading states, errores
- **Navegación**: Estado de rutas y breadcrumbs

### Requisitos del Proyecto
- Estado global accesible desde cualquier componente
- Sincronización automática entre componentes
- Persistencia de estado crítico
- Manejo de estados asíncronos
- Performance optimizada
- Testing friendly

### Alternativas Consideradas
1. **React Context + useReducer**: ⭐ Seleccionado
2. **Redux Toolkit**: Rechazado (over-engineering)
3. **Zustand**: Rechazado (menos maduro)
4. **Jotai**: Rechazado (muy nuevo)
5. **Apollo Client**: Rechazado (solo para GraphQL)

## Decisión
Implementar **React Context + useReducer** como estrategia principal de gestión de estado:

### Arquitectura de Estado

#### 1. Context Global (AuthContext)
```javascript
// src/context/AuthContext.jsx
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);
  
  return (
    <AuthContext.Provider value={{ state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
}
```

#### 2. Hooks Personalizados
```javascript
// Hooks para diferentes aspectos del estado
export function useAuth() {
  return useContext(AuthContext);
}

export function useAuthStatus() {
  const { isAuthenticated, isLoading } = useAuth();
  return { isAuthenticated, isLoading };
}

export function useUser() {
  const { user, isAuthenticated } = useAuth();
  return { user, isAuthenticated };
}
```

#### 3. Patrón Observer
- **Subject**: AuthProvider
- **Observers**: Componentes que usan useAuth()
- **Notifications**: Re-render automático en cambios

### Estructura del Estado

#### Estado de Autenticación
```javascript
const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  permissions: []
};
```

#### Estado de UI
```javascript
const uiState = {
  modals: {
    isOpen: false,
    type: null,
    data: null
  },
  loading: {
    global: false,
    components: {}
  },
  errors: {
    global: null,
    components: {}
  }
};
```

### Patrones Implementados

#### 1. Observer Pattern
- **Implementación**: React Context
- **Ventajas**: Bajo acoplamiento, notificaciones automáticas
- **Uso**: Estado de autenticación global

#### 2. Factory Pattern
- **Implementación**: ModalFactory
- **Ventajas**: Creación consistente de modales
- **Uso**: Diferentes tipos de modales

#### 3. Decorator Pattern
- **Implementación**: HOCs para componentes
- **Ventajas**: Funcionalidades adicionales sin modificar componentes
- **Uso**: Logging, permisos, loading states

## Consecuencias

### Positivas
- ✅ **Simplicidad**: React Context es nativo y simple
- ✅ **Performance**: Re-renders optimizados
- ✅ **Testing**: Fácil de testear con providers
- ✅ **TypeScript**: Compatible con TypeScript
- ✅ **Bundle size**: No dependencias externas
- ✅ **Learning curve**: Curva de aprendizaje baja

### Negativas
- ❌ **Re-renders**: Posibles re-renders innecesarios
- ❌ **Complejidad**: Puede volverse complejo con mucho estado
- ❌ **Debugging**: Más difícil debuggear que Redux DevTools
- ❌ **Escalabilidad**: Limitado para aplicaciones muy grandes

### Riesgos
- **Riesgo Bajo**: Patrón probado y documentado
- **Mitigación**: Hooks optimizados y memoización

## Implementación

### Estructura de Archivos
```
src/
├── context/
│   ├── AuthContext.jsx          # Context principal
│   ├── UIContext.jsx            # Context de UI (futuro)
│   └── __tests__/
│       └── AuthContext.test.js  # Tests del context
├── hooks/
│   ├── useAuth.js               # Hook de autenticación
│   ├── useModal.js              # Hook de modales
│   └── useAPI.js                # Hook de API calls
├── patterns/
│   ├── ModalFactory.jsx         # Factory para modales
│   └── Decorators.jsx           # HOCs decoradores
└── utils/
    ├── stateUtils.js            # Utilidades de estado
    └── constants.js             # Constantes de estado
```

### Context de Autenticación
```javascript
// src/context/AuthContext.jsx
import React, { createContext, useContext, useReducer, useCallback } from 'react';

const AuthContext = createContext();

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, isLoading: true, error: null };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isLoading: false,
        error: null
      };
    case 'LOGIN_FAILURE':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: action.payload
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null
      };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    default:
      return state;
  }
};

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    isAuthenticated: false,
    isLoading: false,
    error: null
  });

  const login = useCallback(async (credentials) => {
    dispatch({ type: 'LOGIN_START' });
    try {
      const user = await api.login(credentials);
      dispatch({ type: 'LOGIN_SUCCESS', payload: user });
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE', payload: error.message });
    }
  }, []);

  const logout = useCallback(() => {
    dispatch({ type: 'LOGOUT' });
  }, []);

  const clearError = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' });
  }, []);

  return (
    <AuthContext.Provider value={{
      ...state,
      login,
      logout,
      clearError
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
```

### Hook de Modales
```javascript
// src/hooks/useModal.js
import { useState, useCallback } from 'react';
import { ModalFactory, MODAL_TYPES } from '../patterns/ModalFactory';

export function useModal() {
  const [modalState, setModalState] = useState({
    isOpen: false,
    type: MODAL_TYPES.INFO,
    title: '',
    message: '',
    onConfirm: null,
    onCancel: null
  });

  const showModal = useCallback((type, title, message, onConfirm, onCancel) => {
    setModalState({
      isOpen: true,
      type,
      title,
      message,
      onConfirm,
      onCancel
    });
  }, []);

  const hideModal = useCallback(() => {
    setModalState(prev => ({ ...prev, isOpen: false }));
  }, []);

  const ModalComponent = useCallback(() => {
    return ModalFactory.createModal(modalState.type, {
      ...modalState,
      onClose: hideModal
    });
  }, [modalState, hideModal]);

  return {
    showModal,
    hideModal,
    ModalComponent,
    MODAL_TYPES
  };
}
```

### Optimizaciones de Performance

#### 1. Memoización de Context
```javascript
const contextValue = useMemo(() => ({
  ...state,
  login,
  logout,
  clearError
}), [state, login, logout, clearError]);
```

#### 2. Hooks Específicos
```javascript
// Evitar re-renders innecesarios
export function useAuthStatus() {
  const { isAuthenticated, isLoading } = useAuth();
  return { isAuthenticated, isLoading };
}
```

#### 3. Memoización de Componentes
```javascript
const ExpensiveComponent = memo(({ user }) => {
  // Componente que solo se re-renderiza cuando user cambia
  return <div>{user.name}</div>;
});
```

### Testing del Estado

#### Tests de Context
```javascript
// src/context/__tests__/AuthContext.test.js
describe('AuthContext', () => {
  test('proporciona estado inicial correcto', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );
    
    expect(screen.getByText('Not Authenticated')).toBeInTheDocument();
  });

  test('maneja login correctamente', async () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );
    
    fireEvent.click(screen.getByText('Login'));
    
    await waitFor(() => {
      expect(screen.getByText('Authenticated')).toBeInTheDocument();
    });
  });
});
```

#### Tests de Hooks
```javascript
// src/hooks/__tests__/useModal.test.js
describe('useModal', () => {
  test('muestra modal cuando se llama showModal', () => {
    const { result } = renderHook(() => useModal());
    
    act(() => {
      result.current.showModal(MODAL_TYPES.SUCCESS, 'Test', 'Message');
    });
    
    expect(result.current.ModalComponent()).toBeDefined();
  });
});
```

## Migración y Evolución

### Fase Actual
- ✅ React Context para autenticación
- ✅ Hooks personalizados
- ✅ Patrón Observer
- ✅ Factory para modales

### Fase 2
- [ ] Context separado para UI state
- [ ] Persistencia con localStorage
- [ ] Optimistic updates
- [ ] Undo/Redo functionality

### Fase 3
- [ ] Redux Toolkit para estado complejo
- [ ] RTK Query para datos del servidor
- [ ] Redux DevTools
- [ ] Time-travel debugging

## Consideraciones de Performance

### Métricas
- **Re-renders**: < 5 por acción de usuario
- **Bundle size**: < 50KB para state management
- **Memory usage**: < 10MB para estado
- **Time to interactive**: < 100ms

### Optimizaciones
- **Memoización**: useMemo y useCallback
- **Code splitting**: Lazy loading de contextos
- **Tree shaking**: Eliminación de código no usado
- **Bundle analysis**: Análisis de tamaño

## Seguridad

### Protección de Estado
- **Validación**: Validación de datos de entrada
- **Sanitización**: Sanitización de datos del servidor
- **Encryption**: Encriptación de datos sensibles
- **Access control**: Control de acceso a estado

### Persistencia Segura
```javascript
// Persistencia segura de estado
const saveToStorage = (key, data) => {
  try {
    const encrypted = encrypt(JSON.stringify(data));
    localStorage.setItem(key, encrypted);
  } catch (error) {
    console.error('Error saving to storage:', error);
  }
};
```

## Referencias
- [React Context Documentation](https://react.dev/learn/passing-data-deeply-with-context)
- [useReducer Hook](https://react.dev/reference/react/useReducer)
- [State Management Patterns](https://kentcdodds.com/blog/application-state-management-with-react)
- [Testing React Context](https://testing-library.com/docs/example-react-context)
