# ADR-002: Arquitectura de Microservicios

## Estado
Aceptado

## Fecha
2025-01-08

## Contexto
El Sistema Escolar requiere manejar múltiples dominios de negocio:
- **Autenticación y autorización**
- **Gestión de inscripciones**
- **Procesamiento de pagos**
- **Gestión de perfiles de usuario**

### Requisitos Técnicos
- Escalabilidad independiente de servicios
- Tecnologías heterogéneas permitidas
- Despliegue independiente
- Tolerancia a fallos
- Desarrollo en equipo

### Alternativas Consideradas
1. **Monolito**: Una sola aplicación
2. **Microservicios**: Servicios independientes
3. **Arquitectura de capas**: Separación por capas

## Decisión
Implementar arquitectura de microservicios con los siguientes servicios:

### Servicios Identificados
1. **API Gateway** (`services/api-gateway/`)
   - Punto de entrada único
   - Enrutamiento de peticiones
   - Autenticación centralizada
   - Rate limiting

2. **Servicio de Inscripciones** (`services/servicio-inscripciones/`)
   - Gestión de materias
   - Proceso de inscripción
   - Validación de cupos
   - Estados de inscripción

3. **Servicio de Pagos** (`services/servicio-pagos/`)
   - Procesamiento de pagos
   - Historial de transacciones
   - Integración con pasarelas de pago
   - Estados de pago

4. **Frontend** (`frontend/`)
   - Interfaz de usuario React
   - Consumo de APIs
   - Gestión de estado local
   - Enrutamiento del lado del cliente

### Patrón de Comunicación
- **Síncrona**: HTTP/REST para comunicación directa
- **Asíncrona**: Eventos para notificaciones (futuro)

## Consecuencias

### Positivas
- ✅ **Escalabilidad**: Cada servicio puede escalar independientemente
- ✅ **Tecnología**: Flexibilidad para usar diferentes tecnologías
- ✅ **Despliegue**: Despliegue independiente de servicios
- ✅ **Equipos**: Equipos pueden trabajar independientemente
- ✅ **Tolerancia a fallos**: Fallo de un servicio no afecta otros
- ✅ **Mantenibilidad**: Código más organizado por dominio

### Negativas
- ❌ **Complejidad**: Mayor complejidad operacional
- ❌ **Latencia**: Comunicación entre servicios añade latencia
- ❌ **Consistencia**: Manejo de transacciones distribuidas
- ❌ **Debugging**: Más difícil rastrear problemas entre servicios
- ❌ **Testing**: Pruebas de integración más complejas

### Riesgos
- **Riesgo Medio**: Complejidad operacional
- **Mitigación**: Documentación clara y monitoreo

## Implementación

### Estructura de Directorios
```
sistema-escolar-master/
├── frontend/                    # React App
├── services/
│   ├── api-gateway/            # API Gateway
│   ├── servicio-inscripciones/ # Inscripciones Service
│   └── servicio-pagos/         # Pagos Service
└── docs/                       # Documentación
```

### Tecnologías por Servicio
- **Frontend**: React + Vite + Tailwind CSS
- **API Gateway**: Node.js + Express + http-proxy-middleware
- **Inscripciones**: Node.js + Express
- **Pagos**: Node.js + Express + node-fetch

### Comunicación
```mermaid
graph TD
    A[Frontend React] --> B[API Gateway]
    B --> C[Servicio Inscripciones]
    B --> D[Servicio Pagos]
    C --> E[Base de Datos Inscripciones]
    D --> F[Base de Datos Pagos]
```

### Endpoints Principales
```
API Gateway (Puerto 3000)
├── /api/auth/*          → Autenticación
├── /api/inscripciones/* → Servicio Inscripciones
└── /api/pagos/*         → Servicio Pagos

Servicio Inscripciones (Puerto 3001)
├── /materias            → Lista de materias
├── /inscribir           → Inscribir materia
└── /estudiante/:id      → Inscripciones del estudiante

Servicio Pagos (Puerto 3002)
├── /realizar            → Realizar pago
├── /historial/:id       → Historial de pagos
└── /estudiante/:id      → Pagos del estudiante
```

## Monitoreo y Observabilidad

### Logging
- Logs estructurados en cada servicio
- Correlación de requests con trace IDs
- Niveles de log: ERROR, WARN, INFO, DEBUG

### Métricas
- Tiempo de respuesta por endpoint
- Tasa de errores por servicio
- Throughput de requests
- Uso de recursos (CPU, memoria)

### Health Checks
- Endpoint `/health` en cada servicio
- Verificación de dependencias
- Estado de la base de datos

## Testing Strategy

### Niveles de Pruebas
1. **Unit Tests**: Cada servicio individualmente
2. **Integration Tests**: Comunicación entre servicios
3. **Contract Tests**: Validación de APIs
4. **E2E Tests**: Flujos completos de usuario

### Herramientas
- **Jest**: Pruebas unitarias
- **Supertest**: Pruebas de API
- **React Testing Library**: Pruebas de componentes
- **Docker Compose**: Entorno de pruebas

## Despliegue

### Estrategia
- **Blue-Green Deployment**: Para servicios críticos
- **Rolling Updates**: Para actualizaciones menores
- **Feature Flags**: Para funcionalidades experimentales

### Infraestructura
- **Desarrollo**: Docker Compose local
- **Staging**: Servidores virtuales
- **Producción**: Kubernetes (futuro)

## Evolución Futura

### Fase 2
- [ ] Base de datos por servicio
- [ ] Event sourcing para auditoría
- [ ] CQRS para consultas complejas

### Fase 3
- [ ] Service mesh (Istio)
- [ ] Circuit breakers
- [ ] Distributed tracing

## Referencias
- [Microservices Architecture](https://microservices.io/)
- [Building Microservices](https://samnewman.io/books/building_microservices/)
- [Microservices Patterns](https://microservices.io/patterns/)
