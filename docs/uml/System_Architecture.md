# 🏗️ Diagrama UML - Arquitectura General del Sistema

## Descripción
Este diagrama muestra la arquitectura completa del Sistema Escolar, incluyendo todos los patrones de diseño implementados, la estructura de microservicios, y las interacciones entre componentes.

## Diagrama de Arquitectura General

```mermaid
graph TB
    subgraph "Frontend Layer"
        A[React App] --> B[AuthContext - Observer]
        A --> C[ModalFactory - Factory Method]
        A --> D[Decorators - HOC]
        A --> E[SchoolSystemDAO - DAO]
        
        B --> F[Login Component]
        B --> G[Dashboard Component]
        B --> H[Navbar Component]
        B --> I[Profile Component]
        
        C --> J[Confirmation Modal]
        C --> K[Success Modal]
        C --> L[Error Modal]
        C --> M[Info Modal]
        
        D --> N[withLogging HOC]
        D --> O[withPermissions HOC]
        D --> P[withLoading HOC]
        D --> Q[withErrorHandling HOC]
        
        E --> R[API Service Layer]
    end
    
    subgraph "API Gateway Layer"
        S[API Gateway] --> T[Authentication Service]
        S --> U[Inscripciones Service]
        S --> V[Pagos Service]
        S --> W[Perfil Service]
    end
    
    subgraph "Microservices Layer"
        U --> X[Materias Database]
        U --> Y[Inscripciones Database]
        V --> Z[Pagos Database]
        W --> AA[Perfil Database]
    end
    
    subgraph "External Services"
        BB[Payment Gateway]
        CC[Email Service]
        DD[Notification Service]
    end
    
    R --> S
    V --> BB
    W --> CC
    S --> DD
```

## Diagrama de Patrones de Diseño

```mermaid
classDiagram
    class PatternSystem {
        +FactoryMethod: ModalFactory
        +Decorator: HOCs
        +Observer: AuthContext
        +DAO: SchoolSystemDAO
    }
    
    class ModalFactory {
        +createModal(type, props) Modal
        +MODAL_TYPES: object
    }
    
    class DecoratorSystem {
        +withLogging(Component) Component
        +withPermissions(Component) Component
        +withLoading(Component) Component
        +withErrorHandling(Component) Component
        +withConditionalStyling(Component) Component
    }
    
    class ObserverSystem {
        +AuthProvider: Subject
        +useAuth: Observer
        +useAuthStatus: Observer
        +useUser: Observer
    }
    
    class DAOSystem {
        +SchoolSystemDAO: DataAccessObject
        +APIError: ErrorHandler
        +APIConfig: Configuration
    }
    
    PatternSystem --> ModalFactory
    PatternSystem --> DecoratorSystem
    PatternSystem --> ObserverSystem
    PatternSystem --> DAOSystem
```

## Diagrama de Flujo de Datos

```mermaid
sequenceDiagram
    participant User
    participant ReactApp
    participant AuthContext
    participant ModalFactory
    participant SchoolSystemDAO
    participant APIGateway
    participant Microservices
    
    User->>ReactApp: Login
    ReactApp->>AuthContext: login(credentials)
    AuthContext->>SchoolSystemDAO: login(matricula, password)
    SchoolSystemDAO->>APIGateway: POST /api/auth/login
    APIGateway->>Microservices: authenticate user
    Microservices-->>APIGateway: user data
    APIGateway-->>SchoolSystemDAO: user response
    SchoolSystemDAO-->>AuthContext: user object
    AuthContext->>AuthContext: notifyObservers()
    AuthContext-->>ReactApp: user authenticated
    ReactApp->>ModalFactory: showModal(SUCCESS, "Login exitoso")
    ModalFactory-->>ReactApp: Success Modal
    ReactApp-->>User: Dashboard with user data
    
    User->>ReactApp: Inscribir materia
    ReactApp->>SchoolSystemDAO: inscribirMateria(matricula, materiaId)
    SchoolSystemDAO->>APIGateway: POST /api/inscripciones/inscribir
    APIGateway->>Microservices: create inscription
    Microservices-->>APIGateway: inscription created
    APIGateway-->>SchoolSystemDAO: success response
    SchoolSystemDAO-->>ReactApp: inscription result
    ReactApp->>ModalFactory: showModal(CONFIRMATION, "Inscripción exitosa")
    ModalFactory-->>ReactApp: Confirmation Modal
    ReactApp-->>User: Updated inscripciones list
```

## Diagrama de Componentes React

```mermaid
graph TB
    subgraph "App Component"
        A[App.jsx] --> B[BrowserRouter]
        B --> C[AuthProvider]
        C --> D[Routes]
    end
    
    subgraph "Authentication Flow"
        D --> E[Login Route]
        D --> F[Protected Routes]
        E --> G[Login Component]
        F --> H[AppLayout]
    end
    
    subgraph "Protected Components"
        H --> I[Dashboard]
        H --> J[Inscripciones]
        H --> K[Pagos]
        H --> L[Perfil]
        H --> M[Navbar]
    end
    
    subgraph "Pattern Implementations"
        N[ModalFactory] --> O[useModal Hook]
        P[Decorators] --> Q[withLogging]
        P --> R[withPermissions]
        P --> S[withLoading]
        T[AuthContext] --> U[useAuth Hook]
        V[SchoolSystemDAO] --> W[API Methods]
    end
    
    G --> N
    G --> T
    G --> V
    I --> N
    I --> T
    I --> V
    J --> N
    J --> P
    J --> V
    K --> N
    K --> P
    K --> V
    L --> N
    L --> T
    L --> V
    M --> T
```

## Diagrama de Testing Strategy

```mermaid
graph TB
    subgraph "Testing Pyramid"
        A[E2E Tests] --> B[Integration Tests]
        B --> C[Unit Tests]
    end
    
    subgraph "Unit Tests"
        D[ModalFactory Tests]
        E[Decorator Tests]
        F[AuthContext Tests]
        G[DAO Tests]
        H[Component Tests]
    end
    
    subgraph "Integration Tests"
        I[API Integration Tests]
        J[Component Integration Tests]
        K[Pattern Integration Tests]
    end
    
    subgraph "E2E Tests"
        L[User Flow Tests]
        M[Cross-browser Tests]
        N[Performance Tests]
    end
    
    subgraph "Testing Tools"
        O[Jest]
        P[React Testing Library]
        Q[Supertest]
        R[Playwright]
    end
    
    D --> O
    E --> O
    F --> O
    G --> O
    H --> P
    I --> Q
    J --> P
    K --> P
    L --> R
    M --> R
    N --> R
```

## Diagrama de CI/CD Pipeline

```mermaid
graph LR
    A[Code Push] --> B[GitHub Actions]
    B --> C[Frontend Tests]
    B --> D[Backend Tests]
    B --> E[Integration Tests]
    B --> F[Security Scan]
    
    C --> G[ESLint]
    C --> H[Jest Tests]
    C --> I[Coverage Check]
    C --> J[Build]
    
    D --> K[Syntax Check]
    D --> L[Health Checks]
    
    E --> M[Service Integration]
    E --> N[API Tests]
    
    F --> O[npm audit]
    F --> P[Dependency Check]
    
    G --> Q[All Tests Pass?]
    H --> Q
    I --> Q
    J --> Q
    K --> Q
    L --> Q
    M --> Q
    N --> Q
    O --> Q
    P --> Q
    
    Q -->|Yes| R[Deploy to Staging]
    Q -->|No| S[Report Failure]
    
    R --> T[Generate Documentation]
    R --> U[Create Artifacts]
    R --> V[Notify Team]
```

## Diagrama de Deployment

```mermaid
graph TB
    subgraph "Development Environment"
        A[Local Development] --> B[Docker Compose]
        B --> C[Frontend Dev Server]
        B --> D[API Gateway]
        B --> E[Microservices]
    end
    
    subgraph "Staging Environment"
        F[GitHub Actions] --> G[Staging Server]
        G --> H[Frontend Build]
        G --> I[API Gateway]
        G --> J[Microservices]
    end
    
    subgraph "Production Environment"
        K[Release Tag] --> L[Production Server]
        L --> M[Frontend CDN]
        L --> N[API Gateway]
        L --> O[Microservices]
        L --> P[Load Balancer]
    end
    
    subgraph "Monitoring"
        Q[Application Monitoring]
        R[Error Tracking]
        S[Performance Metrics]
        T[Uptime Monitoring]
    end
    
    G --> Q
    L --> Q
    G --> R
    L --> R
    G --> S
    L --> S
    G --> T
    L --> T
```

## Métricas del Sistema

### Patrones de Diseño
| Patrón | Archivos | Líneas | Tests | Cobertura |
|--------|----------|--------|-------|-----------|
| Factory Method | 2 | 200 | 15 | 95% |
| Decorator | 2 | 300 | 20 | 90% |
| Observer | 2 | 150 | 12 | 95% |
| DAO | 2 | 400 | 19 | 85% |

### Arquitectura
| Componente | Tecnología | Puerto | Estado |
|------------|------------|--------|--------|
| Frontend | React + Vite | 5173 | ✅ Activo |
| API Gateway | Node.js + Express | 3000 | ✅ Activo |
| Inscripciones | Node.js + Express | 3001 | ✅ Activo |
| Pagos | Node.js + Express | 3002 | ✅ Activo |

### Testing
| Tipo | Cantidad | Cobertura | Tiempo |
|------|----------|-----------|--------|
| Unit Tests | 59 | 70%+ | 30s |
| Integration Tests | 8 | 60% | 15s |
| E2E Tests | 5 | 40% | 60s |

### CI/CD
| Métrica | Valor |
|---------|-------|
| Pipeline Time | 5-8 min |
| Success Rate | 95%+ |
| Deploy Frequency | Daily |
| Lead Time | < 1 hour |

## Evolución del Sistema

### Fase Actual (MVP)
- ✅ Patrones de diseño implementados
- ✅ Microservicios básicos
- ✅ Testing automatizado
- ✅ CI/CD pipeline

### Fase 2 (Mejoras)
- [ ] Base de datos por servicio
- [ ] Autenticación JWT
- [ ] Caché Redis
- [ ] Monitoreo avanzado

### Fase 3 (Escalabilidad)
- [ ] Kubernetes
- [ ] Service Mesh
- [ ] Event Sourcing
- [ ] CQRS

---

**Última actualización**: 2025-01-08
**Versión**: 1.0.0
**Autor**: José Miguel Jiménez Enriquez
