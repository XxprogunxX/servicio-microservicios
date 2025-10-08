# 🎓 Sistema Escolar - Gestión de Inscripciones y Pagos

[![CI/CD Pipeline](https://github.com/javie/sistema-escolar/workflows/CI/CD%20Pipeline/badge.svg)](https://github.com/javie/sistema-escolar/actions)
[![Test Coverage](https://codecov.io/gh/javie/sistema-escolar/branch/main/graph/badge.svg)](https://codecov.io/gh/javie/sistema-escolar)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## 📋 Descripción

Sistema de gestión escolar desarrollado con **React** y **Node.js** que implementa **patrones de diseño GoF** y **mejores prácticas de desarrollo**. El sistema permite a los estudiantes gestionar sus inscripciones, realizar pagos y administrar su perfil académico.

### 🎯 Características Principales

- ✅ **Autenticación de usuarios** con gestión de sesiones
- ✅ **Gestión de inscripciones** a materias académicas
- ✅ **Sistema de pagos** integrado
- ✅ **Perfil de estudiante** personalizable
- ✅ **Arquitectura de microservicios** escalable
- ✅ **Patrones de diseño** implementados y documentados
- ✅ **Testing automatizado** con cobertura del 70%
- ✅ **CI/CD pipeline** completo con GitHub Actions
- ✅ **Documentación técnica** exhaustiva

## 🏗️ Arquitectura del Sistema

### Patrones de Diseño Implementados

| Patrón | Tipo | Implementación | Archivo |
|--------|------|----------------|---------|
| **Factory Method** | Creacional | ModalFactory | `src/patterns/ModalFactory.jsx` |
| **Decorator** | Estructural | HOCs | `src/patterns/Decorators.jsx` |
| **Observer** | Comportamiento | AuthContext | `src/context/AuthContext.jsx` |
| **DAO** | Emergente | SchoolSystemDAO | `src/api.js` |

### Stack Tecnológico

#### Frontend
- **React 19.1.1** - Biblioteca de UI
- **Vite 7.1.7** - Build tool moderno
- **Tailwind CSS 3.4.4** - Framework de estilos
- **React Router DOM 7.9.3** - Enrutamiento

#### Backend
- **Node.js 18+** - Runtime de JavaScript
- **Express 4.18.2** - Framework web
- **CORS 2.8.5** - Cross-Origin Resource Sharing
- **http-proxy-middleware 2.0.6** - API Gateway

#### Testing & CI/CD
- **Jest 30.2.0** - Framework de testing
- **React Testing Library** - Testing de componentes
- **GitHub Actions** - Automatización CI/CD
- **Codecov** - Análisis de cobertura

## 🚀 Instalación y Configuración

### Prerrequisitos

- **Node.js** 18 o superior
- **npm** 8 o superior
- **Git** para clonar el repositorio

### Instalación Rápida

```bash
# 1. Clonar el repositorio
git clone https://github.com/javie/sistema-escolar.git
cd sistema-escolar

# 2. Instalar dependencias del frontend
cd frontend
npm install

# 3. Instalar dependencias de los microservicios
cd ../services/api-gateway
npm install

cd ../servicio-inscripciones
npm install

cd ../servicio-pagos
npm install

# 4. Volver al directorio raíz
cd ../..
```

### Configuración del Entorno

```bash
# Crear archivo de variables de entorno (opcional)
cp .env.example .env

# Editar configuración si es necesario
nano .env
```

### Iniciar el Sistema

#### Opción 1: Inicio Manual (Recomendado para desarrollo)

```bash
# Terminal 1 - API Gateway
cd services/api-gateway
npm start

# Terminal 2 - Servicio Inscripciones
cd services/servicio-inscripciones
npm start

# Terminal 3 - Servicio Pagos
cd services/servicio-pagos
npm start

# Terminal 4 - Frontend
cd frontend
npm run dev
```

#### Opción 2: Script de Inicio (Windows)

```bash
# Ejecutar script de inicio automático
./start-all.bat
```

### Verificar la Instalación

1. **Frontend**: http://localhost:5173
2. **API Gateway**: http://localhost:3000
3. **Servicio Inscripciones**: http://localhost:3001
4. **Servicio Pagos**: http://localhost:3002

## 🧪 Testing

### Ejecutar Pruebas

```bash
# Ejecutar todas las pruebas
cd frontend
npm test

# Ejecutar pruebas en modo watch
npm run test:watch

# Ejecutar pruebas con cobertura
npm run test:coverage

# Ejecutar pruebas para CI
npm run test:ci
```

### Cobertura de Pruebas

| Componente | Cobertura | Tests |
|------------|-----------|-------|
| **Patrones de Diseño** | 90%+ | 35+ |
| **Componentes React** | 80%+ | 15+ |
| **Hooks y Context** | 95%+ | 12+ |
| **API Layer** | 85%+ | 19+ |
| **Total** | **70%+** | **59+** |

## 📚 Documentación

### Patrones de Diseño
- **[Factory Method](./docs/uml/Factory_Method_Pattern.md)** - Creación de modales
- **[Decorator](./docs/uml/Decorator_Pattern.md)** - HOCs para componentes
- **[Observer](./docs/uml/Observer_Pattern.md)** - Gestión de estado
- **[DAO](./docs/uml/DAO_Pattern.md)** - Acceso a datos

### Arquitectura
- **[System Architecture](./docs/uml/System_Architecture.md)** - Vista general
- **[ADR Index](./docs/adr/README.md)** - Decisiones arquitectónicas
- **[CI/CD Pipeline](./docs/CI-CD.md)** - Automatización

### Diagramas UML
- **[UML Index](./docs/uml/README.md)** - Todos los diagramas
- **Diagramas de Clases** - Estructura de patrones
- **Diagramas de Secuencia** - Flujos de interacción
- **Diagramas de Componentes** - Arquitectura del sistema

## 🎯 Uso del Sistema

### Credenciales de Prueba

```
Matrícula: 12345
Contraseña: password123
```

### Funcionalidades Disponibles

#### 1. Autenticación
- Login con matrícula y contraseña
- Gestión de sesión automática
- Logout seguro

#### 2. Dashboard
- Vista general del estudiante
- Materias inscritas
- Próximos periodos académicos

#### 3. Inscripciones
- Lista de materias disponibles
- Inscripción a materias
- Cancelación de inscripciones
- Control de cupos

#### 4. Pagos
- Historial de pagos
- Realización de pagos
- Estados de pago
- Comprobantes

#### 5. Perfil
- Información personal
- Datos académicos
- Configuración de cuenta

## 🔧 Desarrollo

### Estructura del Proyecto

```
sistema-escolar/
├── frontend/                 # Aplicación React
│   ├── src/
│   │   ├── components/      # Componentes React
│   │   ├── patterns/        # Patrones de diseño
│   │   ├── context/         # Context API
│   │   ├── pages/           # Páginas de la app
│   │   ├── __tests__/       # Pruebas unitarias
│   │   └── api.js           # DAO Pattern
│   ├── public/              # Assets estáticos
│   └── package.json         # Dependencias frontend
├── services/                # Microservicios
│   ├── api-gateway/         # API Gateway
│   ├── servicio-inscripciones/
│   └── servicio-pagos/
├── docs/                    # Documentación
│   ├── adr/                 # Architecture Decision Records
│   ├── uml/                 # Diagramas UML
│   └── CI-CD.md            # Pipeline CI/CD
├── .github/                 # GitHub Actions
│   └── workflows/
└── README.md               # Este archivo
```

### Scripts Disponibles

#### Frontend
```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build para producción
npm run preview      # Preview del build
npm run test         # Ejecutar pruebas
npm run test:watch   # Pruebas en modo watch
npm run test:coverage # Pruebas con cobertura
npm run lint         # Linting con ESLint
npm run docs         # Generar documentación JSDoc
```

#### Backend Services
```bash
npm start            # Iniciar servicio
npm run dev          # Modo desarrollo (con nodemon)
npm test             # Ejecutar pruebas
```

### Convenciones de Código

#### Naming Conventions
- **Componentes**: PascalCase (`LoginComponent`)
- **Hooks**: camelCase con prefijo `use` (`useAuth`)
- **Funciones**: camelCase (`handleLogin`)
- **Constantes**: UPPER_SNAKE_CASE (`MODAL_TYPES`)
- **Archivos**: camelCase para componentes, kebab-case para utilidades

#### Estructura de Commits
```
feat: nueva funcionalidad
fix: corrección de bug
docs: actualización de documentación
style: cambios de formato
refactor: refactoring de código
test: agregar o modificar pruebas
chore: tareas de mantenimiento
```

## 🚀 CI/CD Pipeline

### Pipeline Automático

El sistema incluye un pipeline completo de CI/CD que ejecuta:

1. **Instalación de dependencias**
2. **Linting con ESLint**
3. **Pruebas unitarias con Jest**
4. **Verificación de cobertura (70%+)**
5. **Build de la aplicación**
6. **Análisis de seguridad**
7. **Generación de documentación**
8. **Despliegue automático**

### Estados del Pipeline

| Estado | Descripción | Acción |
|--------|-------------|--------|
| ✅ **Success** | Todas las verificaciones pasan | Despliegue automático |
| ❌ **Failure** | Algunas verificaciones fallan | Notificación de error |
| ⚠️ **Warning** | Advertencias menores | Despliegue con advertencias |

### Configuración

- **Trigger**: Push a `main` o `develop`
- **Tiempo de ejecución**: 5-8 minutos
- **Cobertura mínima**: 70%
- **Tests**: 59+ pruebas unitarias

## 📊 Métricas del Proyecto

### Código
- **Líneas de código**: ~2,000
- **Archivos**: 50+
- **Patrones implementados**: 4
- **Tests**: 59+
- **Cobertura**: 70%+

### Arquitectura
- **Microservicios**: 4
- **Componentes React**: 15+
- **Hooks personalizados**: 8+
- **APIs**: 12+ endpoints

### Documentación
- **ADRs**: 6
- **Diagramas UML**: 20+
- **Páginas de documentación**: 15+
- **Ejemplos de código**: 50+

## 🤝 Contribución

### Cómo Contribuir

1. **Fork** el repositorio
2. **Crear** una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. **Commit** tus cambios (`git commit -m 'feat: agregar nueva funcionalidad'`)
4. **Push** a la rama (`git push origin feature/nueva-funcionalidad`)
5. **Abrir** un Pull Request

### Guías de Contribución

- **Código**: Seguir las convenciones establecidas
- **Testing**: Agregar pruebas para nuevas funcionalidades
- **Documentación**: Actualizar documentación relevante
- **Commits**: Usar el formato de commits convencional

### Reportar Issues

- **Bug Reports**: Usar el template de bug report
- **Feature Requests**: Usar el template de feature request
- **Documentación**: Issues específicos para documentación

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo [LICENSE](LICENSE) para más detalles.

## 👨‍💻 Autor

**José Miguel Jiménez Enriquez**
- **Email**: javie@example.com
- **GitHub**: [@javie](https://github.com/javie)
- **LinkedIn**: [Perfil Profesional](https://linkedin.com/in/javie)

## 🙏 Agradecimientos

- **React Team** - Por la excelente biblioteca de UI
- **Vite Team** - Por el build tool moderno
- **Tailwind CSS** - Por el framework de estilos
- **Jest Team** - Por el framework de testing
- **GitHub Actions** - Por la plataforma de CI/CD

## 📞 Soporte

Para soporte técnico o preguntas:

- **Issues**: [GitHub Issues](https://github.com/javie/sistema-escolar/issues)
- **Discussions**: [GitHub Discussions](https://github.com/javie/sistema-escolar/discussions)
- **Email**: javie@example.com

---

## 📈 Roadmap

### Versión 1.1 (Próxima)
- [ ] **Base de datos** por microservicio
- [ ] **Autenticación JWT** mejorada
- [ ] **Caché Redis** para performance
- [ ] **Monitoreo** con Prometheus

### Versión 1.2 (Futuro)
- [ ] **Kubernetes** para orquestación
- [ ] **Service Mesh** con Istio
- [ ] **Event Sourcing** para auditoría
- [ ] **CQRS** para consultas complejas

### Versión 2.0 (Largo plazo)
- [ ] **Micro-frontends** con Module Federation
- [ ] **GraphQL** para APIs
- [ ] **Real-time** con WebSockets
- [ ] **Mobile App** con React Native

---

**Última actualización**: 2025-01-08  
**Versión**: 1.0.0  
**Estado**: ✅ Activo y en desarrollo

---

<div align="center">

**⭐ Si este proyecto te fue útil, ¡dale una estrella! ⭐**

[![GitHub stars](https://img.shields.io/github/stars/javie/sistema-escolar?style=social)](https://github.com/javie/sistema-escolar)
[![GitHub forks](https://img.shields.io/github/forks/javie/sistema-escolar?style=social)](https://github.com/javie/sistema-escolar/fork)

</div>
