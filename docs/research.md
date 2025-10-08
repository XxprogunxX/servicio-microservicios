# Fase 1: Investigación de Patrones y CI/CD

**Nombre:** José Miguel Jimenez Enriquez
**Fecha:** 8 de octubre de 2025

---
## 1. Patrones de Diseño GoF (Gang of Four)

Los patrones de diseño GoF son un conjunto de soluciones probadas y reutilizables a problemas comunes en el diseño de software orientado a objetos. Su objetivo principal es mejorar la flexibilidad, la reutilización y el mantenimiento del código, estableciendo un lenguaje común entre desarrolladores.

### 1.1. Patrones Creacionales
* **Descripción:** Se especializan en los mecanismos de creación de objetos, intentando crear objetos de la manera más adecuada para cada situación. Esto ayuda a que el sistema sea independiente de cómo sus objetos son creados, compuestos y representados.
* **Ejemplo Investigado: Singleton**
    * **Propósito:** Asegurar que una clase tenga una única instancia y proporcionar un punto de acceso global a ella.
    * **Ventajas:** Garantiza el control sobre un recurso único (ej. una conexión a base de datos) y es de fácil acceso desde cualquier parte del código.
    * **Desventajas:** Puede ocultar dependencias y dificultar las pruebas unitarias, ya que introduce un estado global en la aplicación.
    * **Ejemplo de Uso:** En una aplicación, la clase que gestiona la configuración o los logs suele ser un Singleton para asegurar que todos los componentes accedan a la misma instancia y configuración.

### 1.2. Patrones Estructurales
* **Descripción:** Se centran en cómo las clases y objetos se componen para formar estructuras más grandes y complejas, manteniendo al mismo tiempo la flexibilidad y eficiencia de la estructura.
* **Ejemplo Investigado: Adapter**
    * **Propósito:** Permite que interfaces incompatibles trabajen juntas. Actúa como un traductor entre dos objetos para que puedan comunicarse.
    * **Ventajas:** Permite la reutilización de clases existentes con interfaces diferentes y separa el código de la adaptación de la lógica de negocio.
    * **Desventajas:** Puede aumentar la complejidad del código al introducir un nuevo nivel de indirección y objetos adicionales.
    * **Ejemplo de Uso:** Cuando se integra una nueva librería de análisis de datos que devuelve los resultados en XML a un sistema que internamente solo trabaja con objetos JSON. El Adapter se encarga de la conversión.

### 1.3. Patrones de Comportamiento
* **Descripción:** Se ocupan de la comunicación y la asignación de responsabilidades entre objetos. Describen cómo los objetos interactúan y colaboran para realizar tareas que un solo objeto no podría.
* **Ejemplo Investigado: Observer**
    * **Propósito:** Define una dependencia uno-a-muchos entre objetos. Cuando el estado de un objeto (el "sujeto") cambia, todos sus dependientes (los "observadores") son notificados y actualizados automáticamente.
    * **Ventajas:** Fomenta un bajo acoplamiento entre el sujeto y los observadores; se pueden añadir nuevos observadores sin modificar al sujeto.
    * **Desventajas:** Si no se gestiona correctamente, puede llevar a actualizaciones en cascada inesperadas y a una degradación del rendimiento.
    * **Ejemplo de Uso:** En una hoja de cálculo, cuando el valor de una celda cambia, los gráficos que dependen de esa celda se actualizan automáticamente. La celda es el sujeto y los gráficos son los observadores.

---
## 2. Patrones Emergentes
* **MVC (Modelo-Vista-Controlador):** Se usa para separar la lógica de negocio de la interfaz de usuario. Ideal para aplicaciones web o de escritorio donde la representación de los datos (Vista) puede cambiar sin afectar la lógica de datos (Modelo).
* **DAO (Data Access Object):** Se utiliza para abstraer el acceso a la base de datos. Conviene aplicarlo en cualquier aplicación que interactúe con una base de datos para centralizar la lógica de las consultas y facilitar el cambio de motor de base de datos en el futuro.
* **CQRS (Command Query Responsibility Segregation):** Se usa en sistemas complejos donde el rendimiento de lectura y escritura es crítico. Separa los modelos para actualizar datos ("Commands") y para leer datos ("Queries"), permitiendo optimizar cada uno por separado. Es ideal para aplicaciones de analítica o sistemas de eventos.

---
## 3. Anti-Patrones
* **God Object (Objeto Dios):**
    * **Por qué es dañino:** Concentra demasiadas responsabilidades, haciendo que la clase sea extremadamente difícil de mantener, probar y entender. Un cambio pequeño puede tener efectos imprevistos en todo el sistema.
    * **Cómo evitarlo:** Aplicando el Principio de Responsabilidad Única (SRP), dividiendo la clase en otras más pequeñas y cohesivas, cada una con un solo propósito.
* **Spaghetti Code (Código Espagueti):**
    * **Por qué es dañino:** Produce un código con un flujo de control enredado y difícil de seguir. El mantenimiento se convierte en una pesadilla, ya que es casi imposible predecir el impacto de un cambio.
    * **Cómo evitarlo:** Planificando la arquitectura antes de programar, usando funciones pequeñas con propósitos claros y aplicando patrones de diseño que estructuren el código de manera lógica, como MVC.

---
## 4. Integración y Entrega Continua (CI/CD)
* **¿Qué es CI/CD?** Es una práctica de DevOps que automatiza las fases del ciclo de vida del desarrollo de software. Permite a los desarrolladores entregar código de forma más frecuente y fiable. Imagina una línea de ensamblaje automática para tu código.
* **Diferencias:**
    * **CI (Integración Continua):** Los desarrolladores fusionan sus cambios a la rama principal con frecuencia. Cada fusión dispara una compilación y pruebas automáticas.
    * **Continuous Delivery (Entrega Continua):** Es el siguiente paso. Si la CI pasa, el código se empaqueta automáticamente y queda listo para ser desplegado a producción con un solo clic manual.
    * **Continuous Deployment (Despliegue Continuo):** Va un paso más allá y despliega automáticamente a producción cualquier cambio que pase todas las pruebas, sin intervención humana.
* **Herramientas Comunes:** GitHub Actions, GitLab CI, Jenkins, CircleCI.
* **Beneficios:** Reduce los errores manuales, acelera el ciclo de entregas y mejora la productividad del equipo de desarrollo.
* **Ejemplo de Pipeline (YAML para GitHub Actions):**
    ```yaml
    name: Node.js CI
    on: [push]
    jobs:
      build:
        runs-on: ubuntu-latest
        steps:
        - uses: actions/checkout@v3
        - name: Use Node.js
          uses: actions/setup-node@v3
          with:
            node-version: '20.x'
        - run: npm ci
        - run: npm run build --if-present
        - run: npm test
    ```
* **Explicación del YAML:**
    * `name:` Nombra el flujo de trabajo (ej. "Node.js CI").
    * `on: [push]`: Define el evento que dispara el pipeline, en este caso, cada vez que se suben cambios (`push`) al repositorio.
    * `jobs:` Define uno o más trabajos. El trabajo `build` se ejecutará en un servidor virtual con la última versión de Ubuntu.
    * `steps:` Es la secuencia de comandos a ejecutar:
        1.  `actions/checkout@v3`: Descarga el código del repositorio.
        2.  `actions/setup-node@v3`: Configura el entorno de Node.js.
        3.  `npm ci`: Instala las dependencias de forma rápida y limpia desde `package-lock.json`.
        4.  `npm run build --if-present`: Construye el proyecto si existe un script `build`.
        5.  `npm test`: Ejecuta las pruebas automáticas. Si alguna falla, el pipeline se detiene.

---
## 5. Selección Personal de 4 Patrones
* **Creacional - Factory Method:**
    * **Justificación:** En la aplicación se necesitan mostrar diferentes tipos de modales al usuario (confirmación, error, éxito). Un Factory Method permitirá centralizar la creación de estos modales de forma desacoplada.
    * **Cómo se integrará:** Se creará una función `ModalFactory` que reciba un tipo de modal y sus propiedades. Dependiendo del tipo, devolverá un componente de React (un modal) con el estilo y los botones adecuados, evitando lógica `if/else` repetida en los componentes que los usan.
* **Estructural - Decorator:**
    * **Justificación:** Algunos componentes podrían requerir funcionalidades adicionales de forma condicional, como logging, estilos especiales o control de permisos, sin alterar su código interno.
    * **Cómo se integrará:** Se implementará a través de un Componente de Orden Superior (HOC) en React. Por ejemplo, un `withLogging(Componente)` podría envolver cualquier componente para registrar sus eventos de ciclo de vida en la consola, sin modificar el `Componente` original.
* **De Comportamiento - Observer:**
    * **Justificación:** El estado de autenticación del usuario es una pieza de información global que, cuando cambia, debe provocar una reacción en toda la aplicación (ej. cambiar de la vista de Login al Dashboard).
    * **Cómo se integrará:** El `AuthContext` de React ya implementa este patrón. El `AuthProvider` es el "sujeto" que notifica los cambios, y cualquier componente que use el hook `useAuth()` actúa como un "observador" que se re-renderiza cuando el estado del usuario cambia. Se documentará formalmente esta implementación.
* **Emergente - DAO (Data Access Object):**
    * **Justificación:** Es fundamental separar la lógica de la interfaz de usuario de la lógica de acceso a datos para mantener el código limpio, modular y fácil de probar.
    * **Cómo se integrará:** El archivo `src/api.js` actuará como nuestra capa DAO. Centralizará todas las llamadas `fetch` a los microservicios. Los componentes de React llamarán a las funciones de este DAO (`api.login()`, `api.getMaterias()`) en lugar de hacer `fetch` directamente, abstrayendo la fuente de los datos.