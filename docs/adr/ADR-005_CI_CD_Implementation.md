# ADR-005: Implementación de CI/CD

## Estado
Aceptado

## Fecha
2025-01-08

## Contexto
El Sistema Escolar requiere un pipeline de CI/CD robusto que garantice:
- **Calidad del código**: Detección temprana de problemas
- **Despliegue confiable**: Automatización de releases
- **Trazabilidad**: Historial de cambios y deployments
- **Colaboración**: Flujo de trabajo eficiente para el equipo
- **Cumplimiento académico**: Demostración de mejores prácticas

### Requisitos del Proyecto
- Pipeline automatizado con GitHub Actions
- Pruebas unitarias con cobertura >= 70%
- Linting y formateo de código
- Build y despliegue automático
- Generación de documentación
- Notificaciones de estado

### Alternativas Consideradas
1. **GitHub Actions**: ⭐ Seleccionado
2. **GitLab CI**: Rechazado (no es el repositorio principal)
3. **Jenkins**: Rechazado (muy complejo para el proyecto)
4. **CircleCI**: Rechazado (costo adicional)
5. **Azure DevOps**: Rechazado (no es el ecosistema principal)

## Decisión
Implementar **GitHub Actions** como plataforma de CI/CD con la siguiente arquitectura:

### Pipeline Principal (ci-cd.yml)

#### Jobs Paralelos
1. **Frontend Tests**
   - Instalación de dependencias
   - ESLint validation
   - Pruebas unitarias con Jest
   - Verificación de cobertura (70%)
   - Build de la aplicación
   - Subida de artefactos

2. **Backend Tests**
   - Verificación de sintaxis de servicios
   - Test de conectividad
   - Health checks de APIs
   - Validación de endpoints

3. **Integration Tests**
   - Inicio de todos los servicios
   - Pruebas de integración API Gateway
   - Pruebas de integración Frontend
   - Validación de flujos completos

4. **Security Scan**
   - npm audit para vulnerabilidades
   - Análisis de dependencias
   - Verificación de licencias

5. **Documentation**
   - Generación de JSDoc
   - Creación de diagramas UML
   - Despliegue a GitHub Pages

#### Deployment
- **Staging**: Despliegue automático en push a `main`
- **Production**: Despliegue manual con tags de release
- **Rollback**: Capacidad de rollback automático

### Pipeline de Pull Requests (pr-validation.yml)

#### Validaciones
- Formato de código (ESLint)
- Pruebas unitarias
- Cobertura de código
- Build de la aplicación
- Verificación de servicios backend

#### Comentarios Automáticos
- Estado de validación
- Métricas de cobertura
- Enlaces a artefactos
- Próximos pasos

### Pipeline de Releases (release.yml)

#### Proceso de Release
- Trigger con tags `v*`
- Ejecución de todas las pruebas
- Generación de changelog
- Creación de release en GitHub
- Subida de artefactos
- Notificaciones

## Consecuencias

### Positivas
- ✅ **Automatización**: Proceso completamente automatizado
- ✅ **Calidad**: Detección temprana de problemas
- ✅ **Velocidad**: Feedback rápido a desarrolladores
- ✅ **Confianza**: Despliegues seguros y confiables
- ✅ **Trazabilidad**: Historial completo de cambios
- ✅ **Colaboración**: Flujo de trabajo eficiente
- ✅ **Documentación**: Generación automática de docs

### Negativas
- ❌ **Complejidad**: Configuración inicial compleja
- ❌ **Tiempo**: Pipeline toma 5-8 minutos
- ❌ **Recursos**: Uso de minutos de GitHub Actions
- ❌ **Mantenimiento**: Pipeline requiere mantenimiento

### Riesgos
- **Riesgo Bajo**: GitHub Actions es estable y confiable
- **Mitigación**: Documentación clara y monitoreo

## Implementación

### Estructura de Archivos
```
.github/
├── workflows/
│   ├── ci-cd.yml              # Pipeline principal
│   ├── pr-validation.yml      # Validación de PRs
│   ├── release.yml            # Pipeline de releases
│   └── docs.yml              # Despliegue de documentación
├── dependabot.yml             # Actualizaciones automáticas
└── ISSUE_TEMPLATE/            # Templates de issues
    ├── bug_report.md
    └── feature_request.md
```

### Configuración de Workflows

#### CI/CD Principal
```yaml
name: CI/CD Pipeline - Sistema Escolar

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main, develop ]

jobs:
  frontend-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'
      - run: npm ci
      - run: npm run lint
      - run: npm run test:ci
      - run: npm run build
```

#### Validación de PRs
```yaml
name: PR Validation

on:
  pull_request:
    types: [opened, synchronize, reopened]

jobs:
  validate-pr:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - run: npm run lint
      - run: npm run test:ci
      - run: npm run build
```

### Configuración de Dependabot
```yaml
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/frontend"
    schedule:
      interval: "weekly"
    open-pull-requests-limit: 10
```

### Configuración de Codecov
```yaml
coverage:
  status:
    project:
      default:
        target: 70%
        threshold: 5%
```

## Métricas y Monitoreo

### Métricas del Pipeline
| Métrica | Valor |
|---------|-------|
| **Tiempo de ejecución** | 5-8 minutos |
| **Tasa de éxito** | > 95% |
| **Cobertura mínima** | 70% |
| **Tests ejecutados** | 59 |
| **Servicios validados** | 4 |

### Dashboards
- **GitHub Actions**: Estado de workflows
- **Codecov**: Cobertura de código
- **Dependabot**: Actualizaciones de dependencias
- **GitHub Pages**: Documentación desplegada

### Alertas
- **Pipeline fallido**: Notificación inmediata
- **Cobertura baja**: Warning en PR
- **Vulnerabilidades**: Alerta de seguridad
- **Deployment**: Notificación de éxito/fallo

## Estrategia de Despliegue

### Entornos

#### Development
- **Branch**: `develop`
- **Trigger**: Push a develop
- **Deployment**: Automático
- **URL**: `https://dev.sistema-escolar.com`

#### Staging
- **Branch**: `main`
- **Trigger**: Push a main
- **Deployment**: Automático
- **URL**: `https://staging.sistema-escolar.com`

#### Production
- **Branch**: `main`
- **Trigger**: Tag de release `v*`
- **Deployment**: Manual con aprobación
- **URL**: `https://sistema-escolar.com`

### Estrategia de Rollback
- **Automático**: Si health check falla
- **Manual**: Comando de rollback
- **Tiempo**: < 5 minutos

## Seguridad

### Secrets Management
```yaml
secrets:
  GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
  NPM_TOKEN: ${{ secrets.NPM_TOKEN }}
  DEPLOY_KEY: ${{ secrets.DEPLOY_KEY }}
```

### Permisos
- **Read**: Acceso de lectura al repositorio
- **Write**: Escritura de artefactos y comentarios
- **Admin**: Gestión de releases y deployments

### Validaciones de Seguridad
- **Dependabot**: Actualizaciones automáticas
- **npm audit**: Análisis de vulnerabilidades
- **Code scanning**: Análisis de código (futuro)
- **Dependency review**: Revisión de dependencias

## Optimizaciones

### Performance
- **Caching**: Cache de dependencias npm
- **Paralelización**: Jobs independientes en paralelo
- **Artifacts**: Reutilización de builds
- **Matrix builds**: Tests en múltiples versiones

### Costos
- **Minutos gratuitos**: 2000/min mes
- **Uso estimado**: ~500 min/mes
- **Optimización**: Jobs paralelos y caching

## Troubleshooting

### Problemas Comunes

#### Pipeline Falla
```bash
# Verificar localmente
npm run test:ci
npm run lint
npm run build
```

#### Cobertura Baja
```bash
# Verificar cobertura
npm run test:coverage
```

#### Build Falla
```bash
# Verificar dependencias
npm ci
npm run build
```

### Logs y Debugging
- **GitHub Actions**: Logs detallados en la UI
- **Artifacts**: Build artifacts para debugging
- **Notifications**: Alertas por email/Slack

## Evolución Futura

### Fase 2
- [ ] **Docker**: Containerización de servicios
- [ ] **Kubernetes**: Orquestación de contenedores
- [ ] **Helm**: Gestión de releases
- [ ] **ArgoCD**: GitOps para deployment

### Fase 3
- [ ] **Monitoring**: Prometheus + Grafana
- [ ] **Logging**: ELK Stack
- [ ] **Tracing**: Jaeger
- [ ] **Alerting**: PagerDuty

### Fase 4
- [ ] **Multi-cloud**: AWS + Azure + GCP
- [ ] **CDN**: CloudFlare
- [ ] **WAF**: Web Application Firewall
- [ ] **Backup**: Estrategia de backup

## Referencias
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [CI/CD Best Practices](https://docs.github.com/en/actions/learn-github-actions)
- [Dependabot](https://docs.github.com/en/code-security/dependabot)
- [Codecov](https://docs.codecov.com/)
- [GitHub Pages](https://docs.github.com/en/pages)
