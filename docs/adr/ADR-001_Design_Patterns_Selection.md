# ADR-001: Selección de Patrones de Diseño GoF

## Estado
Aceptado

## Fecha
2025-01-08

## Contexto
El proyecto del Sistema Escolar requiere una arquitectura robusta y mantenible. Como parte de la tarea académica, necesitamos implementar y documentar patrones de diseño GoF (Gang of Four) para demostrar el conocimiento de principios de diseño de software.

### Requisitos del Proyecto
- Sistema de gestión escolar con frontend React
- Microservicios backend (API Gateway, Inscripciones, Pagos)
- Necesidad de modales dinámicos
- Control de permisos y autenticación
- Acceso a datos centralizado
- Cobertura de pruebas del 70%

### Patrones Considerados
1. **Creacionales**: Singleton, Factory Method, Builder, Prototype
2. **Estructurales**: Adapter, Decorator, Facade, Proxy
3. **Comportamiento**: Observer, Strategy, Command, State

## Decisión
Implementar los siguientes 4 patrones de diseño:

### 1. Factory Method (Creacional)
- **Archivo**: `src/patterns/ModalFactory.jsx`
- **Propósito**: Crear diferentes tipos de modales (confirmación, éxito, error, info)
- **Justificación**: Centraliza la creación de modales, reduce duplicación de código, facilita mantenimiento

### 2. Decorator (Estructural)
- **Archivo**: `src/patterns/Decorators.jsx`
- **Propósito**: Agregar funcionalidades a componentes sin modificar su código
- **Justificación**: Permite funcionalidades como logging, permisos, loading states de forma modular

### 3. Observer (Comportamiento)
- **Archivo**: `src/context/AuthContext.jsx`
- **Propósito**: Notificar cambios de estado de autenticación a todos los componentes
- **Justificación**: React Context implementa naturalmente el patrón Observer, bajo acoplamiento

### 4. DAO (Data Access Object) - Patrón Emergente
- **Archivo**: `src/api.js`
- **Propósito**: Abstraer el acceso a datos de la lógica de negocio
- **Justificación**: Separación de responsabilidades, facilita testing y cambio de fuentes de datos

## Consecuencias

### Positivas
- ✅ **Mantenibilidad**: Código más organizado y fácil de mantener
- ✅ **Testabilidad**: Patrones facilitan la creación de pruebas unitarias
- ✅ **Reutilización**: Componentes y funciones reutilizables
- ✅ **Flexibilidad**: Fácil agregar nuevas funcionalidades
- ✅ **Documentación**: Patrones bien documentados para aprendizaje

### Negativas
- ❌ **Complejidad**: Aumento inicial en la complejidad del código
- ❌ **Curva de aprendizaje**: Requiere conocimiento de patrones de diseño
- ❌ **Over-engineering**: Posible sobre-ingeniería para un proyecto académico

### Riesgos
- **Riesgo Bajo**: Los patrones seleccionados son apropiados para el contexto
- **Mitigación**: Documentación clara y ejemplos de uso

## Alternativas Consideradas

### Singleton para AuthContext
- **Rechazado**: React Context ya maneja el estado global de forma eficiente
- **Razón**: Observer es más apropiado para notificaciones de cambios

### Strategy para diferentes tipos de modales
- **Rechazado**: Factory Method es más directo para creación de objetos
- **Razón**: No necesitamos intercambiar algoritmos, solo crear objetos

### Facade para API
- **Rechazado**: DAO es más específico para acceso a datos
- **Razón**: DAO se enfoca en abstraer la persistencia de datos

## Implementación

### Estructura de Archivos
```
src/
├── patterns/
│   ├── ModalFactory.jsx      # Factory Method
│   └── Decorators.jsx        # Decorator
├── context/
│   └── AuthContext.jsx       # Observer
└── api.js                    # DAO
```

### Pruebas Unitarias
- Cada patrón tiene su archivo de pruebas correspondiente
- Cobertura mínima del 70%
- Tests de integración entre patrones

## Métricas de Éxito
- [x] Implementación de 4 patrones de diseño
- [x] Documentación completa de cada patrón
- [x] Pruebas unitarias con cobertura >= 70%
- [x] Ejemplos de uso en el código
- [x] ADR documentado

## Referencias
- [Design Patterns: Elements of Reusable Object-Oriented Software](https://en.wikipedia.org/wiki/Design_Patterns)
- [React Patterns](https://reactpatterns.com/)
- [JavaScript Design Patterns](https://www.dofactory.com/javascript/design-patterns)
