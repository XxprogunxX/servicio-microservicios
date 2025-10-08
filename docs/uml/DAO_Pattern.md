# 🗄️ Diagrama UML - DAO Pattern

## Descripción
El patrón DAO (Data Access Object) se implementa para abstraer el acceso a datos de la lógica de negocio. Centraliza todas las operaciones de datos en una clase SchoolSystemDAO que proporciona una interfaz consistente para acceder a los microservicios.

## Diagrama de Clases

```mermaid
classDiagram
    class DataAccessObject {
        +create(data: object) Promise~object~
        +read(id: string) Promise~object~
        +update(id: string, data: object) Promise~object~
        +delete(id: string) Promise~void~
    }
    
    class SchoolSystemDAO {
        -baseURL: string
        -timeout: number
        -retryAttempts: number
        +request(endpoint: string, options: object) Promise~object~
        +requestWithRetry(requestFn: function, attempts: number) Promise~object~
        +login(matricula: string, password: string) Promise~User~
        +logout() Promise~void~
        +getMaterias() Promise~Materia[]~
        +getMateriasInscritas(matricula: string) Promise~Inscripcion[]~
        +inscribirMateria(matricula: string, materiaId: string) Promise~object~
        +cancelarInscripcion(matricula: string, materiaId: string) Promise~object~
        +getPagos(matricula: string) Promise~Pago[]~
        +realizarPago(matricula: string, pagoData: object) Promise~object~
        +getHistorialPagos(matricula: string) Promise~Pago[]~
        +getPerfil(matricula: string) Promise~Perfil~
        +actualizarPerfil(matricula: string, perfilData: object) Promise~Perfil~
    }
    
    class APIError {
        -message: string
        -status: number
        -data: object
        +constructor(message: string, status: number, data: object)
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
    
    class Materia {
        +id: string
        +nombre: string
        +profesor: string
        +inscritos: number
        +cupo: number
    }
    
    class Inscripcion {
        +id: string
        +materiaId: string
        +matricula: string
        +status: string
        +fechaInscripcion: Date
    }
    
    class Pago {
        +id: string
        +matricula: string
        +monto: number
        +concepto: string
        +fecha: Date
        +status: string
    }
    
    class Perfil {
        +matricula: string
        +nombre: string
        +email: string
        +telefono: string
        +direccion: string
    }
    
    class APIConfig {
        +BASE_URL: string
        +TIMEOUT: number
        +RETRY_ATTEMPTS: number
    }
    
    class LoginService {
        +login(matricula: string, password: string) Promise~User~
    }
    
    class InscripcionesService {
        +getMaterias() Promise~Materia[]~
        +getMateriasInscritas(matricula: string) Promise~Inscripcion[]~
        +inscribirMateria(matricula: string, materiaId: string) Promise~object~
        +cancelarInscripcion(matricula: string, materiaId: string) Promise~object~
    }
    
    class PagosService {
        +getPagos(matricula: string) Promise~Pago[]~
        +realizarPago(matricula: string, pagoData: object) Promise~object~
        +getHistorialPagos(matricula: string) Promise~Pago[]~
    }
    
    class PerfilService {
        +getPerfil(matricula: string) Promise~Perfil~
        +actualizarPerfil(matricula: string, perfilData: object) Promise~Perfil~
    }
    
    DataAccessObject <|-- SchoolSystemDAO
    SchoolSystemDAO --> APIError : throws
    SchoolSystemDAO --> APIConfig : uses
    SchoolSystemDAO --> LoginService : implements
    SchoolSystemDAO --> InscripcionesService : implements
    SchoolSystemDAO --> PagosService : implements
    SchoolSystemDAO --> PerfilService : implements
    
    LoginService --> User : returns
    InscripcionesService --> Materia : returns
    InscripcionesService --> Inscripcion : returns
    PagosService --> Pago : returns
    PerfilService --> Perfil : returns
```

## Diagrama de Secuencia

```mermaid
sequenceDiagram
    participant Client
    participant SchoolSystemDAO
    participant APIError
    participant APIGateway
    participant InscripcionesService
    participant PagosService
    
    Client->>SchoolSystemDAO: getMaterias()
    SchoolSystemDAO->>SchoolSystemDAO: requestWithRetry()
    SchoolSystemDAO->>APIGateway: GET /api/inscripciones/materias
    APIGateway->>InscripcionesService: GET /materias
    InscripcionesService-->>APIGateway: [Materia1, Materia2, ...]
    APIGateway-->>SchoolSystemDAO: [Materia1, Materia2, ...]
    SchoolSystemDAO-->>Client: [Materia1, Materia2, ...]
    
    Client->>SchoolSystemDAO: inscribirMateria("12345", "mat1")
    SchoolSystemDAO->>SchoolSystemDAO: requestWithRetry()
    SchoolSystemDAO->>APIGateway: POST /api/inscripciones/inscribir
    APIGateway->>InscripcionesService: POST /inscribir
    InscripcionesService-->>APIGateway: { success: true, inscripcionId: "ins1" }
    APIGateway-->>SchoolSystemDAO: { success: true, inscripcionId: "ins1" }
    SchoolSystemDAO-->>Client: { success: true, inscripcionId: "ins1" }
    
    Client->>SchoolSystemDAO: realizarPago("12345", pagoData)
    SchoolSystemDAO->>SchoolSystemDAO: requestWithRetry()
    SchoolSystemDAO->>APIGateway: POST /api/pagos/realizar
    APIGateway->>PagosService: POST /realizar
    PagosService-->>APIGateway: { success: true, pagoId: "pago1" }
    APIGateway-->>SchoolSystemDAO: { success: true, pagoId: "pago1" }
    SchoolSystemDAO-->>Client: { success: true, pagoId: "pago1" }
    
    Note over Client, PagosService: Error Handling
    Client->>SchoolSystemDAO: getMaterias()
    SchoolSystemDAO->>APIGateway: GET /api/inscripciones/materias
    APIGateway-->>SchoolSystemDAO: 500 Internal Server Error
    SchoolSystemDAO->>SchoolSystemDAO: requestWithRetry() - retry 1
    SchoolSystemDAO->>APIGateway: GET /api/inscripciones/materias
    APIGateway-->>SchoolSystemDAO: 500 Internal Server Error
    SchoolSystemDAO->>APIError: new APIError("Server Error", 500)
    APIError-->>Client: throws APIError
```

## Diagrama de Componentes

```mermaid
graph TB
    subgraph "DAO Layer"
        A[SchoolSystemDAO] --> B[APIError]
        A --> C[APIConfig]
    end
    
    subgraph "Service Interfaces"
        D[LoginService]
        E[InscripcionesService]
        F[PagosService]
        G[PerfilService]
    end
    
    subgraph "Data Models"
        H[User]
        I[Materia]
        J[Inscripcion]
        K[Pago]
        L[Perfil]
    end
    
    subgraph "External Services"
        M[API Gateway]
        N[Inscripciones Microservice]
        O[Pagos Microservice]
        P[Perfil Microservice]
    end
    
    subgraph "Client Components"
        Q[Login Component]
        R[Dashboard Component]
        S[Inscripciones Component]
        T[Pagos Component]
        U[Perfil Component]
    end
    
    A --> D
    A --> E
    A --> F
    A --> G
    
    D --> H
    E --> I
    E --> J
    F --> K
    G --> L
    
    A --> M
    M --> N
    M --> O
    M --> P
    
    Q --> A
    R --> A
    S --> A
    T --> A
    U --> A
```

## Diagrama de Estados

```mermaid
stateDiagram-v2
    [*] --> Idle
    
    Idle --> Requesting : request()
    Requesting --> Success : response ok
    Requesting --> Error : response error
    Requesting --> Retrying : retry needed
    
    Retrying --> Success : retry success
    Retrying --> Error : retry failed
    Retrying --> MaxRetries : retry limit reached
    
    MaxRetries --> Error : final failure
    
    Success --> Idle : complete
    Error --> Idle : complete
    
    state Requesting {
        [*] --> BuildingRequest
        BuildingRequest --> SendingRequest
        SendingRequest --> WaitingResponse
        WaitingResponse --> [*]
    }
    
    state Retrying {
        [*] --> WaitingDelay
        WaitingDelay --> BuildingRequest
    }
    
    state Success {
        [*] --> ProcessingResponse
        ProcessingResponse --> ReturningData
        ReturningData --> [*]
    }
    
    state Error {
        [*] --> CreatingError
        CreatingError --> ThrowingError
        ThrowingError --> [*]
    }
```

## Patrón de Uso

### 1. Configuración del DAO
```javascript
// Instancia singleton del DAO
const schoolDAO = new SchoolSystemDAO({
  BASE_URL: 'https://api-gateway-bimt.onrender.com/api',
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3
});
```

### 2. Uso en Componentes
```javascript
// Componente que usa el DAO
function Inscripciones() {
  const [materias, setMaterias] = useState([]);
  const [loading, setLoading] = useState(false);
  
  useEffect(() => {
    const loadMaterias = async () => {
      setLoading(true);
      try {
        const data = await schoolDAO.getMaterias();
        setMaterias(data);
      } catch (error) {
        console.error('Error cargando materias:', error);
      } finally {
        setLoading(false);
      }
    };
    
    loadMaterias();
  }, []);
  
  const handleInscribir = async (materiaId) => {
    try {
      await schoolDAO.inscribirMateria('12345', materiaId);
      // Actualizar UI
    } catch (error) {
      console.error('Error inscribiendo materia:', error);
    }
  };
  
  return (
    <div>
      {loading ? 'Cargando...' : 
       materias.map(materia => (
         <div key={materia.id}>
           {materia.nombre}
           <button onClick={() => handleInscribir(materia.id)}>
             Inscribir
           </button>
         </div>
       ))}
    </div>
  );
}
```

### 3. Manejo de Errores
```javascript
// Uso con manejo de errores
async function handleLogin(credentials) {
  try {
    const user = await schoolDAO.login(credentials.matricula, credentials.password);
    setUser(user);
  } catch (error) {
    if (error instanceof APIError) {
      if (error.status === 401) {
        setError('Credenciales inválidas');
      } else if (error.status >= 500) {
        setError('Error del servidor, intenta más tarde');
      } else {
        setError('Error inesperado');
      }
    } else {
      setError('Error de conexión');
    }
  }
}
```

## Servicios Implementados

### 1. LoginService
- **login()**: Autenticación de usuario
- **logout()**: Cerrar sesión
- **Manejo de errores**: Credenciales inválidas, errores de red

### 2. InscripcionesService
- **getMaterias()**: Obtener materias disponibles
- **getMateriasInscritas()**: Obtener materias del estudiante
- **inscribirMateria()**: Inscribir a una materia
- **cancelarInscripcion()**: Cancelar inscripción

### 3. PagosService
- **getPagos()**: Obtener pagos del estudiante
- **realizarPago()**: Realizar un pago
- **getHistorialPagos()**: Obtener historial de pagos

### 4. PerfilService
- **getPerfil()**: Obtener perfil del usuario
- **actualizarPerfil()**: Actualizar información del perfil

## Ventajas del Patrón

### ✅ Beneficios
- **Separación de responsabilidades**: Lógica de datos separada de UI
- **Reutilización**: DAO reutilizable en múltiples componentes
- **Testing**: Fácil testing con mocks
- **Mantenibilidad**: Cambios de API centralizados
- **Consistencia**: Interfaz uniforme para todos los datos
- **Error handling**: Manejo centralizado de errores
- **Retry logic**: Reintentos automáticos para fallos temporales

### ❌ Desventajas
- **Complejidad**: Aumenta la complejidad inicial
- **Over-engineering**: Puede ser excesivo para casos simples
- **Performance**: Capa adicional de abstracción
- **Learning curve**: Requiere conocimiento del patrón

## Implementación en el Código

### Archivos Relacionados
- `src/api.js` - Implementación del DAO
- `src/__tests__/api.test.js` - Pruebas unitarias
- `src/components/Login.jsx` - Uso del DAO
- `src/pages/Inscripciones.jsx` - Uso del DAO
- `src/pages/Pagos.jsx` - Uso del DAO

### Métricas
- **Líneas de código**: ~400
- **Pruebas unitarias**: 19 tests
- **Cobertura**: 85%
- **Servicios**: 4 tipos
- **Métodos**: 12 métodos públicos

## Configuración y Uso

### Configuración del DAO
```javascript
// Configuración personalizada
const customDAO = new SchoolSystemDAO({
  BASE_URL: 'http://localhost:3000/api',
  TIMEOUT: 5000,
  RETRY_ATTEMPTS: 2
});
```

### Exportación de Métodos
```javascript
// Métodos individuales para compatibilidad
export const login = (matricula, password) => schoolDAO.login(matricula, password);
export const getMaterias = () => schoolDAO.getMaterias();
export const inscribirMateria = (matricula, materiaId) => 
  schoolDAO.inscribirMateria(matricula, materiaId);
```

### Uso con Hooks
```javascript
// Hook personalizado para usar el DAO
function useAPI() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const execute = async (apiCall) => {
    setLoading(true);
    setError(null);
    try {
      const result = await apiCall();
      return result;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };
  
  return { execute, loading, error };
}
```

## Evolución Futura

### Mejoras Planificadas
- [ ] **Caching**: Sistema de caché para datos frecuentes
- [ ] **Offline Support**: Funcionamiento offline
- [ ] **Real-time Updates**: WebSockets para actualizaciones en tiempo real
- [ ] **Batch Operations**: Operaciones en lote

### Extensiones Posibles
- **Query Builder**: Constructor de consultas dinámicas
- **Data Validation**: Validación de datos de entrada
- **Audit Logging**: Registro de auditoría
- **Rate Limiting**: Control de velocidad de requests

---

**Última actualización**: 2025-01-08
**Versión**: 1.0.0
**Autor**: José Miguel Jiménez Enriquez
