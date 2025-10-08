# 🏭 Diagrama UML - Factory Method Pattern

## Descripción
El patrón Factory Method se utiliza para crear diferentes tipos de modales en el sistema. Centraliza la creación de objetos y proporciona una interfaz consistente para crear modales de confirmación, éxito, error e información.

## Diagrama de Clases

```mermaid
classDiagram
    class ModalFactory {
        +createModal(type: string, props: object) Modal
        -getTypeStyles(type: string) object
    }
    
    class BaseModal {
        -isOpen: boolean
        -onClose: function
        -title: string
        -message: string
        -children: ReactNode
        -type: string
        +render() ReactElement
        -getTypeStyles() object
    }
    
    class MODAL_TYPES {
        +CONFIRMATION: string
        +SUCCESS: string
        +ERROR: string
        +INFO: string
    }
    
    class useModal {
        -modalState: object
        +showModal(type, title, message, onConfirm, onCancel) void
        +hideModal() void
        +ModalComponent() ReactElement
    }
    
    class ConfirmationModal {
        +render() ReactElement
        -renderButtons() ReactElement
    }
    
    class SuccessModal {
        +render() ReactElement
        -renderSuccessButton() ReactElement
    }
    
    class ErrorModal {
        +render() ReactElement
        -renderErrorButton() ReactElement
    }
    
    class InfoModal {
        +render() ReactElement
        -renderInfoButton() ReactElement
    }
    
    ModalFactory --> BaseModal : creates
    ModalFactory --> MODAL_TYPES : uses
    ModalFactory --> ConfirmationModal : creates
    ModalFactory --> SuccessModal : creates
    ModalFactory --> ErrorModal : creates
    ModalFactory --> InfoModal : creates
    useModal --> ModalFactory : uses
    useModal --> MODAL_TYPES : uses
    BaseModal <|-- ConfirmationModal
    BaseModal <|-- SuccessModal
    BaseModal <|-- ErrorModal
    BaseModal <|-- InfoModal
```

## Diagrama de Secuencia

```mermaid
sequenceDiagram
    participant Client
    participant useModal
    participant ModalFactory
    participant BaseModal
    participant MODAL_TYPES
    
    Client->>useModal: showModal(SUCCESS, "Éxito", "Operación completada")
    useModal->>useModal: setModalState({isOpen: true, type: SUCCESS, ...})
    useModal->>ModalFactory: createModal(SUCCESS, props)
    ModalFactory->>MODAL_TYPES: get SUCCESS type
    MODAL_TYPES-->>ModalFactory: "success"
    ModalFactory->>BaseModal: new BaseModal(props, SUCCESS)
    BaseModal->>BaseModal: getTypeStyles(SUCCESS)
    BaseModal-->>ModalFactory: styled modal component
    ModalFactory-->>useModal: SuccessModal component
    useModal-->>Client: ModalComponent ready to render
    
    Client->>useModal: hideModal()
    useModal->>useModal: setModalState({isOpen: false})
    useModal-->>Client: Modal hidden
```

## Diagrama de Componentes

```mermaid
graph TB
    subgraph "Modal Factory System"
        A[ModalFactory] --> B[BaseModal]
        A --> C[ConfirmationModal]
        A --> D[SuccessModal]
        A --> E[ErrorModal]
        A --> F[InfoModal]
        A --> G[MODAL_TYPES]
    end
    
    subgraph "React Hooks"
        H[useModal] --> A
        H --> I[ModalState]
    end
    
    subgraph "React Components"
        J[Login Component] --> H
        K[Dashboard Component] --> H
        L[Inscripciones Component] --> H
    end
    
    subgraph "Styling System"
        M[Tailwind CSS] --> B
        N[Type Styles] --> B
    end
```

## Diagrama de Estados

```mermaid
stateDiagram-v2
    [*] --> ModalClosed
    
    ModalClosed --> ModalOpen : showModal()
    ModalOpen --> ModalClosed : hideModal()
    ModalOpen --> ModalOpen : updateProps()
    
    state ModalOpen {
        [*] --> DeterminingType
        DeterminingType --> ConfirmationModal : type = CONFIRMATION
        DeterminingType --> SuccessModal : type = SUCCESS
        DeterminingType --> ErrorModal : type = ERROR
        DeterminingType --> InfoModal : type = INFO
        
        ConfirmationModal --> [*] : onConfirm() or onCancel()
        SuccessModal --> [*] : onClose()
        ErrorModal --> [*] : onClose()
        InfoModal --> [*] : onClose()
    }
```

## Patrón de Uso

### 1. Creación de Modal
```javascript
// El cliente usa el Factory Method
const { showModal, ModalComponent, MODAL_TYPES } = useModal();

// Crear modal de confirmación
showModal(
  MODAL_TYPES.CONFIRMATION,
  "Confirmar Acción",
  "¿Estás seguro de que quieres continuar?",
  handleConfirm,
  handleCancel
);
```

### 2. Renderizado
```javascript
// El componente se renderiza automáticamente
return (
  <div>
    <button onClick={handleAction}>Acción</button>
    <ModalComponent />
  </div>
);
```

## Ventajas del Patrón

### ✅ Beneficios
- **Centralización**: Toda la lógica de creación en un lugar
- **Consistencia**: Interfaz uniforme para todos los modales
- **Extensibilidad**: Fácil agregar nuevos tipos de modal
- **Mantenibilidad**: Cambios en un solo lugar
- **Reutilización**: Factory reutilizable en toda la app

### ❌ Desventajas
- **Complejidad**: Aumenta la complejidad inicial
- **Over-engineering**: Puede ser excesivo para casos simples
- **Acoplamiento**: Factory conoce todos los tipos de modal

## Implementación en el Código

### Archivos Relacionados
- `src/patterns/ModalFactory.jsx` - Implementación del Factory
- `src/patterns/__tests__/ModalFactory.test.js` - Pruebas unitarias
- `src/components/Login.jsx` - Uso del patrón
- `src/pages/Dashboard.jsx` - Uso del patrón

### Métricas
- **Líneas de código**: ~200
- **Pruebas unitarias**: 15 tests
- **Cobertura**: 95%
- **Tipos de modal**: 4

## Evolución Futura

### Mejoras Planificadas
- [ ] **Modal Builder**: Constructor fluido para modales complejos
- [ ] **Animation System**: Sistema de animaciones para modales
- [ ] **Accessibility**: Mejoras de accesibilidad
- [ ] **Theme Support**: Soporte para temas personalizados

### Extensiones Posibles
- **Modal Registry**: Registro dinámico de tipos de modal
- **Modal Stack**: Pila de modales superpuestos
- **Modal Router**: Enrutamiento basado en modales

---

**Última actualización**: 2025-01-08
**Versión**: 1.0.0
**Autor**: José Miguel Jiménez Enriquez
