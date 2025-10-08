# ADR-003: Estrategia de Testing

## Estado
Aceptado

## Fecha
2025-01-08

## Contexto
El Sistema Escolar requiere una estrategia de testing robusta que garantice:
- **Calidad del código**: Detección temprana de bugs
- **Cobertura mínima**: 70% como requisito académico
- **Confianza en despliegues**: Pipeline CI/CD confiable
- **Mantenibilidad**: Tests que faciliten refactoring
- **Documentación viva**: Tests como especificación del comportamiento

### Requisitos del Proyecto
- Cobertura de código >= 70%
- Tests automatizados en CI/CD
- Pruebas de patrones de diseño implementados
- Validación de funcionalidades críticas
- Tests rápidos y confiables

### Alternativas Consideradas
1. **Sin testing**: Solo desarrollo manual
2. **Testing manual**: Pruebas manuales únicamente
3. **Testing automatizado**: Suite completa de tests automatizados
4. **TDD (Test-Driven Development)**: Desarrollo guiado por tests

## Decisión
Implementar **testing automatizado** con la siguiente estrategia:

### Stack de Testing
- **Jest**: Framework principal de testing
- **React Testing Library**: Testing de componentes React
- **@testing-library/user-event**: Simulación de interacciones de usuario
- **Supertest**: Testing de APIs (futuro)
- **MSW (Mock Service Worker)**: Mocking de APIs (futuro)

### Niveles de Testing

#### 1. Unit Tests (70% del esfuerzo)
- **Propósito**: Probar funciones y componentes individuales
- **Cobertura objetivo**: 80%
- **Ubicación**: `src/**/__tests__/`

**Ejemplos**:
```javascript
// Patrones de diseño
describe('ModalFactory', () => {
  test('crea modal de confirmación correctamente', () => {
    // Test implementation
  });
});

// Componentes React
describe('Login Component', () => {
  test('maneja credenciales inválidas', () => {
    // Test implementation
  });
});

// Utilidades
describe('API Utils', () => {
  test('maneja errores de red correctamente', () => {
    // Test implementation
  });
});
```

#### 2. Integration Tests (20% del esfuerzo)
- **Propósito**: Probar interacción entre componentes
- **Cobertura objetivo**: 60%
- **Ubicación**: `src/__tests__/integration/`

**Ejemplos**:
```javascript
describe('Auth Flow Integration', () => {
  test('login completo funciona correctamente', () => {
    // Test de flujo completo de autenticación
  });
});

describe('Modal Integration', () => {
  test('modal se cierra después de confirmación', () => {
    // Test de interacción con modales
  });
});
```

#### 3. E2E Tests (10% del esfuerzo)
- **Propósito**: Probar flujos completos de usuario
- **Cobertura objetivo**: 40%
- **Herramienta**: Playwright (futuro)

**Ejemplos**:
```javascript
describe('Student Registration Flow', () => {
  test('estudiante puede inscribirse a una materia', async () => {
    // Test de flujo completo
  });
});
```

### Configuración de Testing

#### Jest Configuration
```javascript
// jest.config.mjs
export default {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/**/*.test.{js,jsx}',
    '!src/setupTests.js'
  ],
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70
    }
  }
};
```

#### Test Setup
```javascript
// src/setupTests.js
import '@testing-library/jest-dom';
import { server } from './mocks/server';

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
```

### Patrones de Testing

#### 1. AAA Pattern (Arrange, Act, Assert)
```javascript
test('should create success modal', () => {
  // Arrange
  const props = { isOpen: true, title: 'Success' };
  
  // Act
  const modal = ModalFactory.createModal(MODAL_TYPES.SUCCESS, props);
  render(modal);
  
  // Assert
  expect(screen.getByText('Success')).toBeInTheDocument();
});
```

#### 2. Test Doubles
```javascript
// Mock de funciones
const mockLogin = jest.fn();
jest.mock('../api', () => ({
  login: mockLogin
}));

// Mock de módulos
jest.mock('react-router-dom', () => ({
  useNavigate: () => mockNavigate
}));
```

#### 3. Custom Render
```javascript
// test-utils.js
const customRender = (ui, options) => {
  return render(ui, {
    wrapper: ({ children }) => (
      <AuthProvider>
        <Router>{children}</Router>
      </AuthProvider>
    ),
    ...options
  });
};
```

### Cobertura de Testing

#### Métricas por Categoría
| Categoría | Cobertura Mínima | Cobertura Objetivo |
|-----------|------------------|-------------------|
| **Patrones de Diseño** | 90% | 95% |
| **Componentes React** | 70% | 80% |
| **Utilidades** | 80% | 90% |
| **Hooks** | 85% | 95% |
| **API Layer** | 75% | 85% |

#### Exclusions
```javascript
// Archivos excluidos de cobertura
const exclusions = [
  'src/main.jsx',
  'src/setupTests.js',
  'src/**/*.stories.js',
  'src/**/__tests__/**',
  'src/**/*.test.js'
];
```

### Testing de Patrones de Diseño

#### Factory Method
```javascript
describe('ModalFactory', () => {
  test('crea todos los tipos de modal', () => {
    Object.values(MODAL_TYPES).forEach(type => {
      const modal = ModalFactory.createModal(type, mockProps);
      expect(modal).toBeDefined();
    });
  });
});
```

#### Decorator Pattern
```javascript
describe('withLogging HOC', () => {
  test('agrega funcionalidad de logging', () => {
    const consoleSpy = jest.spyOn(console, 'log');
    const LoggedComponent = withLogging(TestComponent);
    render(<LoggedComponent />);
    expect(consoleSpy).toHaveBeenCalled();
  });
});
```

#### Observer Pattern
```javascript
describe('AuthContext Observer', () => {
  test('notifica cambios a observadores', () => {
    const { result } = renderHook(() => useAuth());
    act(() => {
      result.current.login(mockUser);
    });
    expect(result.current.isAuthenticated).toBe(true);
  });
});
```

#### DAO Pattern
```javascript
describe('SchoolSystemDAO', () => {
  test('maneja errores de API correctamente', async () => {
    fetch.mockRejectedValue(new Error('Network error'));
    await expect(dao.getMaterias()).rejects.toThrow(APIError);
  });
});
```

### CI/CD Integration

#### Pipeline de Testing
```yaml
# .github/workflows/ci-cd.yml
- name: Run Tests
  run: npm run test:ci

- name: Upload Coverage
  uses: codecov/codecov-action@v3
  with:
    file: ./coverage/lcov.info
```

#### Scripts de Testing
```json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "test:ci": "jest --ci --coverage --watchAll=false"
  }
}
```

## Consecuencias

### Positivas
- ✅ **Calidad**: Detección temprana de bugs
- ✅ **Confianza**: Despliegues más seguros
- ✅ **Documentación**: Tests como especificación
- ✅ **Refactoring**: Cambios seguros al código
- ✅ **Cobertura**: Cumple requisito del 70%
- ✅ **CI/CD**: Pipeline confiable

### Negativas
- ❌ **Tiempo**: Desarrollo inicial más lento
- ❌ **Mantenimiento**: Tests requieren mantenimiento
- ❌ **Complejidad**: Configuración inicial compleja
- ❌ **Falsos positivos**: Tests que fallan sin razón

### Riesgos
- **Riesgo Bajo**: Estrategia probada y documentada
- **Mitigación**: Documentación clara y ejemplos

## Métricas de Éxito

### Cobertura Actual
- **Líneas**: 70%+
- **Funciones**: 70%+
- **Branches**: 70%+
- **Statements**: 70%+

### Calidad de Tests
- **Tests por patrón**: 10+ tests
- **Tiempo de ejecución**: < 30 segundos
- **Falsos positivos**: < 5%
- **Mantenibilidad**: Tests legibles y mantenibles

## Evolución Futura

### Fase 2
- [ ] E2E tests con Playwright
- [ ] Visual regression testing
- [ ] Performance testing
- [ ] Accessibility testing

### Fase 3
- [ ] Mutation testing
- [ ] Property-based testing
- [ ] Contract testing entre servicios
- [ ] Load testing

## Referencias
- [Jest Documentation](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
- [Test Coverage](https://istanbul.js.org/)
