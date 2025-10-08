# 👁️ Diagrama UML - Observer Pattern

## Descripción
El patrón Observer se implementa usando React Context para notificar cambios de estado de autenticación a todos los componentes suscritos. El AuthProvider actúa como Subject y los componentes que usan useAuth() actúan como Observers.

## Diagrama de Clases

```mermaid
classDiagram
    class Subject {
        +observers: Observer[]
        +attach(observer: Observer) void
        +detach(observer: Observer) void
        +notify() void
    }
    
    class Observer {
        +update() void
    }
    
    class AuthProvider {
        -user: User | null
        -isAuthenticated: boolean
        -isLoading: boolean
        -error: string | null
        +login(userData: User) void
        +logout() void
        +clearError() void
        +notifyObservers() void
    }
    
    class AuthContext {
        +Provider: ReactComponent
        +Consumer: ReactComponent
    }
    
    class useAuth {
        +isAuthenticated: boolean
        +user: User | null
        +isLoading: boolean
        +error: string | null
        +login: function
        +logout: function
        +clearError: function
    }
    
    class useAuthStatus {
        +isAuthenticated: boolean
        +isLoading: boolean
    }
    
    class useUser {
        +user: User | null
        +isAuthenticated: boolean
    }
    
    class LoginComponent {
        +useAuth: useAuth
        +render() ReactElement
        +handleLogin() void
    }
    
    class DashboardComponent {
        +useAuth: useAuth
        +render() ReactElement
    }
    
    class NavbarComponent {
        +useAuthStatus: useAuthStatus
        +render() ReactElement
    }
    
    class ProfileComponent {
        +useUser: useUser
        +render() ReactElement
    }
    
    class User {
        +id: number
        +nombre: string
        +matricula: string
        +email: string
        +carrera: string
        +cuatrimestre: string
        +grupo: string
        +permisos: string[]
    }
    
    Subject <|-- AuthProvider
    Observer <|-- LoginComponent
    Observer <|-- DashboardComponent
    Observer <|-- NavbarComponent
    Observer <|-- ProfileComponent
    
    AuthProvider --> AuthContext : provides
    AuthContext --> useAuth : creates
    useAuth --> useAuthStatus : extends
    useAuth --> useUser : extends
    
    LoginComponent --> useAuth : uses
    DashboardComponent --> useAuth : uses
    NavbarComponent --> useAuthStatus : uses
    ProfileComponent --> useUser : uses
    
    AuthProvider --> User : manages
```

## Diagrama de Secuencia

```mermaid
sequenceDiagram
    participant User
    participant LoginComponent
    participant AuthProvider
    participant DashboardComponent
    participant NavbarComponent
    participant ProfileComponent
    participant API
    
    User->>LoginComponent: enter credentials
    LoginComponent->>AuthProvider: login(credentials)
    AuthProvider->>API: authenticate user
    API-->>AuthProvider: user data
    AuthProvider->>AuthProvider: setUser(userData)
    AuthProvider->>AuthProvider: notifyObservers()
    
    par Notify all observers
        AuthProvider->>LoginComponent: update()
        AuthProvider->>DashboardComponent: update()
        AuthProvider->>NavbarComponent: update()
        AuthProvider->>ProfileComponent: update()
    end
    
    LoginComponent->>LoginComponent: re-render (redirect to dashboard)
    DashboardComponent->>DashboardComponent: re-render (show user data)
    NavbarComponent->>NavbarComponent: re-render (show logout button)
    ProfileComponent->>ProfileComponent: re-render (show profile info)
    
    User->>NavbarComponent: click logout
    NavbarComponent->>AuthProvider: logout()
    AuthProvider->>AuthProvider: setUser(null)
    AuthProvider->>AuthProvider: notifyObservers()
    
    par Notify all observers
        AuthProvider->>LoginComponent: update()
        AuthProvider->>DashboardComponent: update()
        AuthProvider->>NavbarComponent: update()
        AuthProvider->>ProfileComponent: update()
    end
    
    LoginComponent->>LoginComponent: re-render (show login form)
    DashboardComponent->>DashboardComponent: re-render (redirect to login)
    NavbarComponent->>NavbarComponent: re-render (show login button)
    ProfileComponent->>ProfileComponent: re-render (hide profile)
```

## Diagrama de Componentes

```mermaid
graph TB
    subgraph "Observer Pattern Implementation"
        A[AuthProvider] --> B[AuthContext]
        B --> C[useAuth]
        C --> D[useAuthStatus]
        C --> E[useUser]
    end
    
    subgraph "Observer Components"
        F[LoginComponent]
        G[DashboardComponent]
        H[NavbarComponent]
        I[ProfileComponent]
        J[InscripcionesComponent]
        K[PagosComponent]
    end
    
    subgraph "State Management"
        L[User State]
        M[Loading State]
        N[Error State]
        O[Authentication State]
    end
    
    subgraph "External Dependencies"
        P[API Service]
        Q[Local Storage]
        R[React Router]
    end
    
    A --> L
    A --> M
    A --> N
    A --> O
    
    C --> F
    C --> G
    D --> H
    E --> I
    C --> J
    C --> K
    
    A --> P
    A --> Q
    F --> R
    G --> R
```

## Diagrama de Estados

```mermaid
stateDiagram-v2
    [*] --> NotAuthenticated
    
    NotAuthenticated --> Authenticating : login()
    Authenticating --> Authenticated : login success
    Authenticating --> NotAuthenticated : login failure
    
    Authenticated --> LoggingOut : logout()
    LoggingOut --> NotAuthenticated : logout complete
    
    state NotAuthenticated {
        [*] --> Idle
        Idle --> [*]
    }
    
    state Authenticating {
        [*] --> ValidatingCredentials
        ValidatingCredentials --> [*] : success or failure
    }
    
    state Authenticated {
        [*] --> UserLoggedIn
        UserLoggedIn --> [*]
    }
    
    state LoggingOut {
        [*] --> ClearingSession
        ClearingSession --> [*]
    }
```

## Patrón de Uso

### 1. Configuración del Provider
```javascript
// Envolver la aplicación con el AuthProvider
function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
```

### 2. Uso en Componentes
```javascript
// Componente que observa cambios de autenticación
function Dashboard() {
  const { user, isAuthenticated, logout } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  
  return (
    <div>
      <h1>Bienvenido, {user.nombre}</h1>
      <button onClick={logout}>Cerrar Sesión</button>
    </div>
  );
}
```

### 3. Hooks Especializados
```javascript
// Hook optimizado para solo estado de autenticación
function Navbar() {
  const { isAuthenticated, isLoading } = useAuthStatus();
  
  return (
    <nav>
      {isLoading ? 'Cargando...' : 
       isAuthenticated ? 'Usuario logueado' : 'No logueado'}
    </nav>
  );
}

// Hook optimizado para solo datos de usuario
function Profile() {
  const { user, isAuthenticated } = useUser();
  
  return isAuthenticated ? (
    <div>Perfil de {user.nombre}</div>
  ) : null;
}
```

## Implementación del Patrón

### 1. Subject (AuthProvider)
```javascript
export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);
  
  // Método para notificar a todos los observadores
  const notifyObservers = useCallback((newUser) => {
    console.log('[AuthContext] Notificando cambio de estado a observadores:', 
                newUser ? 'Usuario logueado' : 'Usuario deslogueado');
  }, []);
  
  const login = useCallback((userData) => {
    dispatch({ type: 'LOGIN_SUCCESS', payload: userData });
    notifyObservers(userData);
  }, [notifyObservers]);
  
  return (
    <AuthContext.Provider value={{ ...state, login, logout, clearError }}>
      {children}
    </AuthContext.Provider>
  );
}
```

### 2. Observer (useAuth Hook)
```javascript
export function useAuth() {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  
  return context;
}
```

### 3. Notificación Automática
```javascript
// React Context automáticamente notifica a todos los componentes
// que usan useAuth() cuando el estado cambia
function MyComponent() {
  const { isAuthenticated, user } = useAuth();
  
  // Este componente se re-renderiza automáticamente
  // cuando el estado de autenticación cambia
  return <div>{isAuthenticated ? user.nombre : 'No logueado'}</div>;
}
```

## Ventajas del Patrón

### ✅ Beneficios
- **Bajo acoplamiento**: Componentes no dependen directamente entre sí
- **Notificaciones automáticas**: React maneja las notificaciones
- **Fácil agregar observadores**: Solo usar useAuth() en cualquier componente
- **Estado centralizado**: Un solo lugar para el estado de autenticación
- **Performance**: Re-renders optimizados por React
- **Testing**: Fácil de testear con providers

### ❌ Desventajas
- **Re-renders**: Todos los observadores se re-renderizan en cada cambio
- **Dependencia de React**: Específico para React Context
- **Debugging**: Más difícil debuggear el flujo de datos
- **Over-engineering**: Puede ser excesivo para casos simples

## Implementación en el Código

### Archivos Relacionados
- `src/context/AuthContext.jsx` - Implementación del Observer
- `src/context/__tests__/AuthContext.test.js` - Pruebas unitarias
- `src/components/Login.jsx` - Componente Observer
- `src/pages/Dashboard.jsx` - Componente Observer
- `src/components/AppLayout.jsx` - Componente Observer

### Métricas
- **Líneas de código**: ~150
- **Pruebas unitarias**: 12 tests
- **Cobertura**: 95%
- **Componentes observadores**: 8+

## Ejemplos de Uso

### Login con Notificación
```javascript
function Login() {
  const { login, isLoading } = useAuth();
  
  const handleLogin = async (credentials) => {
    try {
      const userData = await api.login(credentials);
      login(userData); // Notifica a todos los observadores
    } catch (error) {
      setError(error.message);
    }
  };
  
  return (
    <form onSubmit={handleLogin}>
      {/* Formulario de login */}
    </form>
  );
}
```

### Dashboard que Reacciona a Cambios
```javascript
function Dashboard() {
  const { user, isAuthenticated } = useAuth();
  
  // Se re-renderiza automáticamente cuando el usuario cambia
  useEffect(() => {
    if (isAuthenticated) {
      loadUserData(user.id);
    }
  }, [isAuthenticated, user]);
  
  return (
    <div>
      <h1>Dashboard de {user?.nombre}</h1>
      {/* Contenido del dashboard */}
    </div>
  );
}
```

## Evolución Futura

### Mejoras Planificadas
- [ ] **Optimización de Re-renders**: useMemo y useCallback
- [ ] **Selectores**: Hooks que solo se actualizan cuando datos específicos cambian
- [ ] **Middleware**: Sistema de middleware para acciones
- [ ] **DevTools**: Herramientas de desarrollo para debugging

### Extensiones Posibles
- **Persistencia**: Persistir estado en localStorage
- **Sincronización**: Sincronización entre pestañas
- **Offline Support**: Funcionamiento offline
- **Real-time Updates**: Actualizaciones en tiempo real

---

**Última actualización**: 2025-01-08
**Versión**: 1.0.0
**Autor**: José Miguel Jiménez Enriquez
