# 🚀 CI/CD Pipeline - Sistema Escolar

## 📋 Descripción General

Este proyecto implementa un pipeline de CI/CD completo usando GitHub Actions que automatiza:

- ✅ **Pruebas unitarias** con Jest
- ✅ **Linting** con ESLint
- ✅ **Análisis de seguridad** con npm audit
- ✅ **Build** de la aplicación
- ✅ **Generación de documentación** con JSDoc
- ✅ **Despliegue automático** a staging
- ✅ **Notificaciones** de estado

## 🔄 Flujo del Pipeline

### 1. **Trigger Events**
- Push a `main` o `develop`
- Pull Requests
- Tags de release (`v*`)

### 2. **Jobs Paralelos**

#### 🧪 Frontend Tests
```yaml
- Instalar dependencias
- Ejecutar ESLint
- Ejecutar pruebas unitarias
- Verificar cobertura (70%)
- Build de la aplicación
- Subir artefactos
```

#### 🔧 Backend Tests
```yaml
- Verificar sintaxis de servicios
- Test de conectividad
- Health checks
```

#### 🔗 Integration Tests
```yaml
- Iniciar todos los servicios
- Test de integración API Gateway
- Test de integración Frontend
```

#### 🔒 Security Scan
```yaml
- npm audit para vulnerabilidades
- Análisis de dependencias
```

#### 📚 Documentation
```yaml
- Generar JSDoc
- Crear diagramas UML
- Desplegar a GitHub Pages
```

### 3. **Deployment**
- Solo en branch `main`
- Despliegue a staging
- Notificaciones de estado

## 📊 Métricas del Pipeline

| Métrica | Valor |
|---------|-------|
| **Tiempo de ejecución** | ~5-8 minutos |
| **Cobertura mínima** | 70% |
| **Pruebas** | 59 tests |
| **Servicios** | 4 (Frontend + 3 Backend) |

## 🛠️ Configuración

### Archivos de Configuración

```
.github/
├── workflows/
│   ├── ci-cd.yml          # Pipeline principal
│   ├── pr-validation.yml  # Validación de PRs
│   ├── release.yml        # Pipeline de releases
│   └── docs.yml          # Despliegue de documentación
├── dependabot.yml         # Actualizaciones automáticas
└── ISSUE_TEMPLATE/        # Templates de issues
```

### Variables de Entorno

```yaml
# Requeridas
GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}

# Opcionales
NODE_VERSION: '18'
COVERAGE_THRESHOLD: 70
```

## 🚦 Estados del Pipeline

### ✅ Success
- Todas las pruebas pasan
- Cobertura >= 70%
- Build exitoso
- Sin vulnerabilidades críticas

### ❌ Failure
- Pruebas fallan
- Cobertura < 70%
- Build falla
- Vulnerabilidades críticas

### ⚠️ Warning
- Vulnerabilidades moderadas
- Warnings de linting
- Cobertura cercana al límite

## 📈 Mejoras Implementadas

### 1. **Paralelización**
- Jobs independientes ejecutan en paralelo
- Reducción de tiempo de ~15 min a ~8 min

### 2. **Caching**
- Cache de dependencias npm
- Reutilización entre runs

### 3. **Artifacts**
- Build artifacts para deployment
- Documentación generada
- Reportes de cobertura

### 4. **Notificaciones**
- Comentarios automáticos en PRs
- Notificaciones de deployment
- Badges de estado

## 🔧 Comandos Locales

```bash
# Ejecutar pipeline localmente
npm run test:ci
npm run lint
npm run build
npm run docs

# Ver documentación
npm run docs:serve
```

## 📚 Documentación Generada

- **JSDoc**: `docs/jsdoc/`
- **UML Diagrams**: `docs/uml/`
- **API Docs**: `docs/api/`
- **GitHub Pages**: `https://sistema-escolar-docs.github.io`

## 🐛 Troubleshooting

### Error: Tests Failing
```bash
# Verificar localmente
npm run test:ci
npm run lint
```

### Error: Build Failing
```bash
# Verificar build local
npm run build
```

### Error: Coverage Low
```bash
# Verificar cobertura
npm run test:coverage
```

## 🎯 Próximas Mejoras

- [ ] **Docker containers** para servicios
- [ ] **Kubernetes** para deployment
- [ ] **Monitoring** con Prometheus
- [ ] **Alerting** con Slack/Discord
- [ ] **Performance testing** con Lighthouse
- [ ] **E2E testing** con Playwright

## 📞 Soporte

Para problemas con el pipeline:

1. Revisar logs en GitHub Actions
2. Ejecutar comandos localmente
3. Verificar configuración
4. Crear issue con detalles

---

**Última actualización**: $(date)
**Versión del pipeline**: 1.0.0
