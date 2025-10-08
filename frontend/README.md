# 🎓 Frontend - Sistema Escolar

## Descripción
Aplicación frontend del Sistema Escolar desarrollada con **React 19** y **Vite**. Implementa patrones de diseño GoF y mejores prácticas de desarrollo moderno.

## 🚀 Inicio Rápido

### Instalación
```bash
npm install
```

### Desarrollo
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Testing
```bash
npm test
npm run test:coverage
```

## 🏗️ Arquitectura

### Patrones de Diseño Implementados

#### 1. Factory Method Pattern
- **Archivo**: `src/patterns/ModalFactory.jsx`
- **Propósito**: Crear diferentes tipos de modales
- **Uso**: `const { showModal, ModalComponent } = useModal();`

#### 2. Decorator Pattern
- **Archivo**: `src/patterns/Decorators.jsx`
- **Propósito**: Agregar funcionalidades a componentes
- **Uso**: `const EnhancedComponent = withLogging(MyComponent);`

#### 3. Observer Pattern
- **Archivo**: `src/context/AuthContext.jsx`
- **Propósito**: Gestión de estado global
- **Uso**: `const { user, login, logout } = useAuth();`

#### 4. DAO Pattern
- **Archivo**: `src/api.js`
- **Propósito**: Acceso centralizado a datos
- **Uso**: `const materias = await getMaterias();`

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes React
│   ├── AppLayout.jsx   # Layout principal
│   └── Login.jsx       # Componente de login
├── context/            # Context API
│   └── AuthContext.jsx # Context de autenticación
├── pages/              # Páginas de la aplicación
│   ├── Dashboard.jsx   # Dashboard principal
│   ├── Inscripciones.jsx # Gestión de inscripciones
│   ├── Pagos.jsx       # Gestión de pagos
│   └── Perfil.jsx      # Perfil del usuario
├── patterns/           # Patrones de diseño
│   ├── ModalFactory.jsx # Factory Method
│   └── Decorators.jsx  # Decorator Pattern
├── __tests__/          # Pruebas unitarias
│   ├── api.test.js     # Tests del DAO
│   └── patterns/       # Tests de patrones
├── api.js              # DAO Pattern
├── App.jsx             # Componente principal
└── main.jsx            # Punto de entrada
```

## 🧪 Testing

### Ejecutar Pruebas
```bash
# Todas las pruebas
npm test

# Modo watch
npm run test:watch

# Con cobertura
npm run test:coverage

# Para CI
npm run test:ci
```

### Cobertura
- **Objetivo**: 70%+
- **Actual**: 70%+
- **Tests**: 59+

## 🎨 Styling

### Tailwind CSS
El proyecto usa Tailwind CSS para estilos:

```jsx
<div className="bg-white rounded-lg shadow p-6">
  <h1 className="text-3xl font-bold text-gray-800">
    Título
  </h1>
</div>
```

### Configuración
- **Archivo**: `tailwind.config.js`
- **Tema**: Verde escolar
- **Responsive**: Mobile-first

## 🔧 Scripts Disponibles

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build para producción |
| `npm run preview` | Preview del build |
| `npm run test` | Ejecutar pruebas |
| `npm run test:watch` | Pruebas en modo watch |
| `npm run test:coverage` | Pruebas con cobertura |
| `npm run test:ci` | Pruebas para CI |
| `npm run lint` | Linting con ESLint |
| `npm run docs` | Generar documentación |

## 📚 Documentación

### Patrones de Diseño
- [Factory Method](../docs/uml/Factory_Method_Pattern.md)
- [Decorator](../docs/uml/Decorator_Pattern.md)
- [Observer](../docs/uml/Observer_Pattern.md)
- [DAO](../docs/uml/DAO_Pattern.md)

### Arquitectura
- [System Architecture](../docs/uml/System_Architecture.md)
- [ADR Index](../docs/adr/README.md)

## 🚀 Despliegue

### Build de Producción
```bash
npm run build
```

### Preview Local
```bash
npm run preview
```

### Variables de Entorno
```bash
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=Sistema Escolar
```

## 🤝 Contribución

### Convenciones
- **Componentes**: PascalCase
- **Hooks**: camelCase con prefijo `use`
- **Funciones**: camelCase
- **Archivos**: camelCase para componentes

### Testing
- Agregar tests para nuevas funcionalidades
- Mantener cobertura >= 70%
- Usar React Testing Library

### Commits
```
feat: nueva funcionalidad
fix: corrección de bug
docs: actualización de documentación
test: agregar o modificar pruebas
```

## 📞 Soporte

Para preguntas sobre el frontend:
- **Issues**: [GitHub Issues](https://github.com/javie/sistema-escolar/issues)
- **Email**: javie@example.com

---

**Última actualización**: 2025-01-08  
**Versión**: 1.0.0