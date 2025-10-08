# 🎨 Diagrama UML - Decorator Pattern

## Descripción
El patrón Decorator se implementa usando Higher Order Components (HOCs) en React para agregar funcionalidades a componentes sin modificar su código original. Permite funcionalidades como logging, permisos, loading states y manejo de errores.

## Diagrama de Clases

```mermaid
classDiagram
    class Component {
        +render() ReactElement
        +props: object
    }
    
    class Decorator {
        +WrappedComponent: Component
        +render() ReactElement
        +enhance(component: Component) Component
    }
    
    class withLogging {
        +componentName: string
        +render() ReactElement
        +logMount() void
        +logUnmount() void
        +logProps(props: object) void
    }
    
    class withPermissions {
        +requiredPermissions: string[]
        +render() ReactElement
        +hasPermission(permission: string) boolean
        +renderAccessDenied() ReactElement
    }
    
    class withLoading {
        +render() ReactElement
        +renderLoading() ReactElement
        +renderComponent() ReactElement
    }
    
    class withErrorHandling {
        +errorConfig: object
        +render() ReactElement
        +renderError() ReactElement
        +renderRetryButton() ReactElement
    }
    
    class withConditionalStyling {
        +styleConfig: object
        +render() ReactElement
        +getConditionalClasses() string
        +applyStyles() void
    }
    
    class withMultipleDecorators {
        +decorators: Decorator[]
        +applyDecorators(component: Component) Component
    }
    
    class TestComponent {
        +children: ReactNode
        +render() ReactElement
    }
    
    class LoggedComponent {
        +render() ReactElement
    }
    
    class ProtectedComponent {
        +render() ReactElement
    }
    
    class LoadingComponent {
        +render() ReactElement
    }
    
    class ErrorHandledComponent {
        +render() ReactElement
    }
    
    class StyledComponent {
        +render() ReactElement
    }
    
    Decorator <|-- withLogging
    Decorator <|-- withPermissions
    Decorator <|-- withLoading
    Decorator <|-- withErrorHandling
    Decorator <|-- withConditionalStyling
    Decorator <|-- withMultipleDecorators
    
    withLogging --> TestComponent : wraps
    withPermissions --> TestComponent : wraps
    withLoading --> TestComponent : wraps
    withErrorHandling --> TestComponent : wraps
    withConditionalStyling --> TestComponent : wraps
    
    withLogging --> LoggedComponent : creates
    withPermissions --> ProtectedComponent : creates
    withLoading --> LoadingComponent : creates
    withErrorHandling --> ErrorHandledComponent : creates
    withConditionalStyling --> StyledComponent : creates
```

## Diagrama de Secuencia

```mermaid
sequenceDiagram
    participant Client
    participant withLogging
    participant withPermissions
    participant withLoading
    participant TestComponent
    participant Console
    
    Client->>withLogging: withLogging(TestComponent, "TestComponent")
    withLogging->>withLogging: create LoggedComponent
    withLogging-->>Client: LoggedComponent
    
    Client->>withPermissions: withPermissions(LoggedComponent, ["read:data"])
    withPermissions->>withPermissions: create ProtectedComponent
    withPermissions-->>Client: ProtectedComponent
    
    Client->>withLoading: withLoading(ProtectedComponent)
    withLoading->>withLoading: create LoadingComponent
    withLoading-->>Client: LoadingComponent
    
    Client->>LoadingComponent: render({ isLoading: true, user: mockUser })
    LoadingComponent->>withLoading: check isLoading
    withLoading->>withLoading: renderLoading()
    withLoading-->>Client: Loading spinner
    
    Client->>LoadingComponent: render({ isLoading: false })
    LoadingComponent->>withPermissions: check permissions
    withPermissions->>withPermissions: hasPermission("read:data")
    withPermissions->>withLogging: render()
    withLogging->>Console: log("[TestComponent] Componente montado")
    withLogging->>TestComponent: render()
    TestComponent-->>Client: Rendered component
```

## Diagrama de Componentes

```mermaid
graph TB
    subgraph "Decorator System"
        A[withLogging] --> B[LoggedComponent]
        C[withPermissions] --> D[ProtectedComponent]
        E[withLoading] --> F[LoadingComponent]
        G[withErrorHandling] --> H[ErrorHandledComponent]
        I[withConditionalStyling] --> J[StyledComponent]
    end
    
    subgraph "Base Components"
        K[TestComponent]
        L[LoginComponent]
        M[DashboardComponent]
        N[InscripcionesComponent]
    end
    
    subgraph "Enhanced Components"
        O[LoggedLoginComponent]
        P[ProtectedDashboardComponent]
        Q[LoadingInscripcionesComponent]
        R[ErrorHandledTestComponent]
    end
    
    subgraph "Utility Functions"
        S[withMultipleDecorators]
        T[createEnhancedComponent]
    end
    
    A --> K
    C --> L
    E --> M
    G --> N
    
    S --> A
    S --> C
    S --> E
    S --> G
    
    T --> S
```

## Diagrama de Estados

```mermaid
stateDiagram-v2
    [*] --> ComponentCreated
    
    ComponentCreated --> DecoratorApplied : apply decorator
    DecoratorApplied --> ComponentRendered : render()
    
    state ComponentRendered {
        [*] --> CheckingPermissions
        CheckingPermissions --> AccessDenied : no permissions
        CheckingPermissions --> CheckingLoading : has permissions
        CheckingLoading --> LoadingState : isLoading = true
        CheckingLoading --> CheckingError : isLoading = false
        LoadingState --> CheckingError : isLoading = false
        CheckingError --> ErrorState : error exists
        CheckingError --> RenderingComponent : no error
        ErrorState --> RenderingComponent : error cleared
        RenderingComponent --> LoggingActivity : component rendered
        LoggingActivity --> [*] : complete
        AccessDenied --> [*] : access denied
    }
    
    ComponentRendered --> ComponentRendered : props changed
    ComponentRendered --> [*] : unmount
```

## Patrón de Uso

### 1. Decorador Individual
```javascript
// Aplicar un solo decorador
const LoggedComponent = withLogging(TestComponent, 'TestComponent');
const ProtectedComponent = withPermissions(LoggedComponent, ['read:data']);
```

### 2. Múltiples Decoradores
```javascript
// Aplicar múltiples decoradores
const EnhancedComponent = withMultipleDecorators(
  withLogging(TestComponent, 'TestComponent'),
  withPermissions,
  withLoading,
  withErrorHandling
);
```

### 3. Uso en Componentes
```javascript
// Usar el componente decorado
function MyComponent() {
  return (
    <EnhancedComponent
      isLoading={false}
      error={null}
      user={currentUser}
      data={componentData}
    />
  );
}
```

## Decoradores Implementados

### 1. withLogging
- **Propósito**: Agregar logging de ciclo de vida
- **Funcionalidad**: Log de mount, unmount y cambios de props
- **Uso**: Debugging y monitoreo

### 2. withPermissions
- **Propósito**: Control de acceso basado en permisos
- **Funcionalidad**: Verificación de permisos del usuario
- **Uso**: Protección de componentes sensibles

### 3. withLoading
- **Propósito**: Manejo de estados de carga
- **Funcionalidad**: Mostrar spinner mientras carga
- **Uso**: Feedback visual durante operaciones asíncronas

### 4. withErrorHandling
- **Propósito**: Manejo centralizado de errores
- **Funcionalidad**: Mostrar errores y botón de reintentar
- **Uso**: Gestión de errores de API y validación

### 5. withConditionalStyling
- **Propósito**: Aplicar estilos condicionales
- **Funcionalidad**: Estilos basados en props
- **Uso**: Temas y estados visuales

## Ventajas del Patrón

### ✅ Beneficios
- **Flexibilidad**: Agregar funcionalidades sin modificar código original
- **Reutilización**: Decoradores reutilizables en múltiples componentes
- **Composición**: Combinar múltiples decoradores
- **Separación**: Separación clara de responsabilidades
- **Testing**: Fácil testing de decoradores individuales

### ❌ Desventajas
- **Complejidad**: Aumenta la complejidad del código
- **Performance**: Múltiples wrappers pueden afectar performance
- **Debugging**: Más difícil debuggear componentes decorados
- **Props drilling**: Props adicionales pasadas a través de wrappers

## Implementación en el Código

### Archivos Relacionados
- `src/patterns/Decorators.jsx` - Implementación de decoradores
- `src/patterns/__tests__/Decorators.test.js` - Pruebas unitarias
- `src/components/Login.jsx` - Uso de decoradores
- `src/pages/Dashboard.jsx` - Uso de decoradores

### Métricas
- **Líneas de código**: ~300
- **Pruebas unitarias**: 20 tests
- **Cobertura**: 90%
- **Decoradores**: 5 tipos

## Ejemplos de Uso

### Login con Logging y Permisos
```javascript
const EnhancedLogin = withMultipleDecorators(
  withLogging(Login, 'Login'),
  withPermissions
);

<EnhancedLogin
  user={user}
  requiredPermissions={['login']}
  onLogin={handleLogin}
/>
```

### Dashboard con Loading y Error Handling
```javascript
const EnhancedDashboard = withMultipleDecorators(
  withLoading,
  withErrorHandling,
  withLogging(Dashboard, 'Dashboard')
);

<EnhancedDashboard
  isLoading={loading}
  error={error}
  data={dashboardData}
  onRetry={handleRetry}
/>
```

## Evolución Futura

### Mejoras Planificadas
- [ ] **TypeScript Support**: Tipado estático para decoradores
- [ ] **Performance Optimization**: Memoización de decoradores
- [ ] **DevTools Integration**: Herramientas de desarrollo
- [ ] **Composition API**: API más fluida para composición

### Extensiones Posibles
- **withAnalytics**: Tracking de eventos
- **withCaching**: Caché de componentes
- **withValidation**: Validación de props
- **withAnimation**: Animaciones automáticas

---

**Última actualización**: 2025-01-08
**Versión**: 1.0.0
**Autor**: José Miguel Jiménez Enriquez
