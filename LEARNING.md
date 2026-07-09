# Documentación de Tipado: Extensión Global para `toSorted()`

Cuando trabajamos con métodos modernos de JavaScript (ES2023) como `.toSorted()` en entornos donde TypeScript no tiene la librería actualizada, podemos solucionar la advertencia inyectando la firma del método directamente en el entorno global.

A continuación, se detalla el funcionamiento de cada bloque del código utilizado:

```typescript
declare global {
  interface Array<T> {
    toSorted(compareFn?: (a: T, b: T) => number): T[]
  }
}

```


## 1. `declare global`

Por defecto, cuando TypeScript procesa un archivo que contiene un `import` o un `export`, lo aísla en su propio **módulo**. Esto significa que cualquier definición que escribas ahí dentro solo existirá de forma local en ese archivo específico.

*   **¿Qué hace?**: Al envolver el código en `declare global`, le indicas a TypeScript que rompa temporalmente el aislamiento del módulo y añada lo que está aquí adentro al catálogo de tipos globales disponible en todo el proyecto.

## 2. `interface Array<T>`

En TypeScript, las interfaces tienen una propiedad única llamada **declaración fusionada** (*declaration merging*). Si declaras una interfaz con un nombre que ya existe en el sistema (como la interfaz nativa `Array`), TypeScript no la sobreescribe ni arroja un error; en su lugar, fusiona ambas interfaces sumando las propiedades nuevas a la original.

*   **¿Qué hace?**: Le indica al compilador que añada un nuevo método a la lista de acciones que todos los arreglos nativos (`Array`) ya saben ejecutar (como `.map()`, `.filter()`, etc.).
*   **El parámetro `<T>`**: Es un tipo genérico que representa el tipo de elemento que guarda el arreglo. Si tu arreglo es de usuarios (`UserResult[]`), `T` tomará el valor de `UserResult`. Si tu arreglo es numérico (`number[]`), `T` será `number`.

## 3. `toSorted(compareFn?: (a: T, b: T) => number): T[];`

Esta es la firma del método, la cual le explica formalmente a TypeScript el comportamiento de la función para habilitar el autocompletado inteligente y validar posibles errores en tiempo de desarrollo:

*   **`compareFn?`**: El signo de interrogación indica que el parámetro es **opcional**. Es totalmente válido invocar `.toSorted()` sin pasarle ninguna función de ordenamiento por dentro.
*   **`(a: T, b: T) => number`**: Si decides proveer una función de comparación, esta debe recibir obligatoriamente dos parámetros (`a` y `b`) del mismo tipo de datos que contiene tu arreglo (`T`). Asimismo, dicha función debe retornar estrictamente un número (`-1`, `0` o `1`) para determinar la prioridad del ordenamiento.
*   **`: T[]`**: Ubicado al final de la firma, indica el tipo de retorno de la función. Significa que `.toSorted()` te devolverá un **nuevo arreglo clonado**, con los elementos ordenados y preservando intacto el tipo de datos original (`T[]`).
