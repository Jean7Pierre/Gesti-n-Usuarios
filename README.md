# Aplicación de Gestión de Usuarios con React y TypeScript

Aplicación de gestión de usuarios desarrollada en React y TypeScript como parte de una prueba técnica. El proyecto consume datos de la API `randomuser.me` y los presenta en una tabla interactiva, permitiendo ordenar, filtrar, eliminar y restaurar usuarios, todo con un sistema de historial de acciones y notificaciones en tiempo real.

## 🚀 Conceptos Técnicos y Arquitectura

Esta sección está diseñada para reclutadores y líderes técnicos, destacando las tecnologías y patrones de diseño implementados.

### Stack Principal
*   **React 19 (Experimental):** Uso de características modernas como el hook `use` para el manejo de promesas directamente en los componentes, `Suspense` para estados de carga declarativos, y `useTransition` / `useDeferredValue` para optimizar la capacidad de respuesta de la UI durante tareas de alta carga (como el filtrado en tiempo real).
*   **TypeScript:** Tipado estricto en todo el proyecto para garantizar la robustez, escalabilidad y facilitar el mantenimiento. Se utiliza inferencia de tipos y tipos explícitos para una mayor claridad del código.
*   **Vite:** Entorno de desarrollo rápido con HMR (Hot Module Replacement) optimizado a través del plugin `eslint-plugin-react-refresh`.

### Patrones de Diseño y Arquitectura
*   **Command Pattern:** Es el núcleo de la lógica de negocio. Cada acción del usuario (eliminar, ordenar, cambiar color) se encapsula como un objeto `Command`. Esto permite:
    *   **Historial de Acciones:** Registrar cada comando ejecutado en un `CommandManager`.
    *   **Funcionalidad Deshacer (Undo):** Implementar fácilmente la capacidad de revertir la última acción (Ctrl + Z) llamando al método `undo()` del último comando.
    *   **Desacoplamiento:** La UI (botones) solo invoca comandos, sin conocer los detalles de la ejecución, lo que facilita la extensibilidad.
*   **Observer Pattern:** Utilizado para un sistema de notificaciones desacoplado. El `CommandManager` (sujeto) notifica a los observadores (como `UINotification`) sobre el inicio o finalización de una acción. Esto permite mostrar "toasts" o notificaciones en la UI sin acoplar la lógica de la UI a la ejecución de los comandos.
*   **Strategy Pattern (simplificado):** La lógica de ordenamiento se gestiona a través de un objeto de estrategias (`SORT_STRATEGIES`). Esto permite cambiar o añadir nuevos algoritmos de ordenamiento (por nombre, país, etc.) de forma limpia y sin modificar el componente principal.

### Manejo de Estado y Hooks Avanzados
*   **Estado Local y Contexto:** Se combina `useState` para el estado local de los componentes con `useContext` (`useSearch`, `useSort`) para compartir estado global de forma eficiente, evitando el *prop-drilling*.
*   **Optimización de Renderizado:**
    *   `useMemo` y `useCallback` se utilizan para memorizar cálculos costosos y funciones, previniendo re-renderizados innecesarios.
    *   `useDeferredValue` y `useTransition` se implementan para el filtrado por país, asegurando que la UI permanezca fluida y receptiva mientras el usuario escribe, al diferir las actualizaciones de baja prioridad.

### Calidad de Código y Tooling
*   **ESLint y Prettier:** Configuración estricta para mantener un estilo de código consistente y detectar errores potenciales de forma temprana.
*   **TypeScript Avanzado:** Se demuestra la capacidad de extender tipos nativos de TypeScript (`Array.prototype.toSorted`) mediante la aumentación de módulos globales (`declare global`), asegurando la compatibilidad con características de JavaScript modernas (ES2023) en entornos de tipado más antiguos.

## 📸 Vista Previa del Proyecto

<!-- Placeholder para una imagen o video de la aplicación -->
!Vista Previa de la Aplicación

## ✨ Características y Funcionalidades

*   **Carga de Datos:** Obtiene y muestra 100 usuarios desde la API `randomuser.me`.
*   **Visualización en Tabla:** Presenta los datos de forma clara y estructurada.
*   **Coloreado de Filas:** Opción para alternar el color de las filas pares e impares, mejorando la legibilidad.
*   **Ordenamiento por Columnas:** Permite ordenar la tabla por país, nombre o apellido al hacer clic en las cabeceras de las columnas.
*   **Filtrado por País:** Campo de búsqueda para filtrar usuarios por país en tiempo real, con un *debounce* implementado con `useDeferredValue` para optimizar el rendimiento.
*   **Eliminación de Filas:** Funcionalidad para eliminar usuarios de la tabla.
*   **Restauración de Estado:**
    *   **Restaurar Todo:** Un botón para recuperar a todos los usuarios eliminados y reiniciar el estado inicial de la tabla.
    *   **Deshacer (Undo):** Atajo de teclado (Ctrl + Z) que revierte la última acción realizada (eliminar, ordenar, etc.), gracias a la implementación del patrón Command.
*   **Manejo de Errores:** La aplicación gestiona elegantemente los errores de la API, mostrando un mensaje y una opción para reintentar la carga de datos.
*   **Notificaciones (Toasts):** Informa al usuario sobre las acciones que se están ejecutando (ej. "Ordenando por país...").
*   **Registro de Acciones (Logs):** Una ruta `/logs` que muestra un historial de todas las acciones realizadas por el usuario, con su fecha y descripción.