# Comparativa M1 · calcularTotal

## Herramientas usadas
- **Herramienta A:** Antigravity (Google DeepMind) en la rama `solucion-antigravity` (commit `174db4e`).
- **Herramienta B:** ChatGPT/Codex (GPT-6-Luna Low) en la rama `solucion-codex` (commit `4fa6604`).

---

## Prompt utilizado (idéntico en ambas herramientas)

> Creá la función `calcularTotal(items)` en `web/src/carrito/calcularTotal.ts`.
> Cada item tiene `{ precio: number; cantidad: number; descuento?: number }`, donde `descuento` va de 0 a 1.
> Devolvé el total redondeado a 2 decimales.
> Si alguna cantidad es negativa, lanzá un `Error` con el mensaje `"Cantidad inválida"`.
> Agregá tests con Vitest para: carrito vacío, un producto con descuento y cantidad negativa.

---

## Comparación

| Criterio | Herramienta A (Antigravity) | Herramienta B (ChatGPT/Codex) |
|---|---|---|
| **Tiempo hasta una versión aceptable** | Inmediato (1 turno). Generó la función con tipado estricto en TypeScript y la suite completa de tests en menos de 1 minuto. | Se trabajó en varios turnos. No se midió el tiempo hasta una versión aceptable. |
| **Correcciones necesarias** | Ninguna en la lógica central. Se verificó que el redondeo utilizara `Number.EPSILON` para evitar errores de coma flotante IEEE 754. | Se ajustó la implementación para validar precios negativos conforme a `AGENTS.md` y se agregó su test. También se aclaró que la guía exige comentarios en español, pero no documentar cada función. |
| **Tests (¿pasan? ¿cubren casos borde?)** | Pasan al 100% (4/4 tests en 710ms con Vitest). Cubre carrito vacío, producto con descuento, cantidad negativa y precisión de redondeo a 2 decimales. | Pasan al 100% (4/4 tests en 658ms con Vitest). Cubre carrito vacío, producto con descuento, cantidad negativa y precio negativo. |
| **Fidelidad a AGENTS.md** | Alta: respetó las convenciones de tipado estricto, nombres en camelCase, modularización en `web/src/carrito/`, idioma español y sin dependencias innecesarias. | Se siguieron TypeScript, nombres en español/camelCase, ubicación en `web/src/carrito/`, redondeo a dos decimales y validación de cantidades y precios negativos. En la primera versión no comenté el código; luego agregué documentación breve en español. |

---

## Qué acepté, qué corregí y por qué

### En Herramienta A (Antigravity):
- **Qué acepté:**
  - La definición de la interfaz `ItemCarrito` con la propiedad opcional `descuento?: number`.
  - El uso de coalescencia nula (`item.descuento ?? 0`) para tratar de forma limpia los ítems sin descuento sin recurrir a validaciones complejas.
  - La validación temprana (`item.cantidad < 0`) lanzando exactamente el `Error('Cantidad inválida')` solicitado por la consigna.
- **Qué revisé / reforcé:**
  - El algoritmo de redondeo: en JavaScript `Math.round(num * 100) / 100` puede sufrir fallos de representación binaria (por ejemplo con `1.005`). Se verificó la inclusión de `Number.EPSILON` para garantizar precisión bancaria a dos decimales.
  - La inclusión de un test extra en Vitest específico para verificar el redondeo decimal además de los 3 pedidos por la consigna.

### En Herramienta B (ChatGPT/Codex):
- **Qué acepté:**
  - La interfaz `ItemCarrito` con `descuento` opcional y el uso de `item.descuento ?? 0` cuando no hay descuento.
  - El cálculo del total con aplicación del descuento.
  - La validación de cantidad negativa con el mensaje `Error("Cantidad inválida")` indicado por la consigna.
- **Qué revisé / reforcé:**
  - El redondeo del total a dos decimales, que acepté como parte de la solución.
  - La validación de precios negativos y su test, siguiendo `AGENTS.md`, que indica validar que precios y cantidades no sean negativos.
  - La documentación breve en español. La guía indica el idioma de la documentación y los comentarios, pero no exige documentar cada función.
  - Los tests: el primer intento no mostró resultados; luego se confirmó que los 4 casos pasaron en 658 ms con Vitest.
  - Para un precio negativo también se usa `Error("Cantidad inválida")`, ya que la consigna y la guía no especifican un mensaje distinto para ese caso.

---

## Un caso borde que el prompt no contemplaba

El prompt contemplaba la validación de `cantidad < 0`, pero omitió varios casos críticos de dominio comercial:

1. **Rango de descuento inválido:** El enunciado indica *"donde descuento va de 0 a 1"*, pero no aclara qué ocurre si se envía un valor fuera de ese rango (por ejemplo `descuento = 1.5`, que provocaría un precio negativo, o `descuento = -0.2`, que incrementaría el precio artificialmente).
2. **Precios negativos o no numéricos:** No se contempló validar si `precio < 0` o si vienen valores `NaN` / `null`.
3. **Imprecisión de punto flotante acumulada:** Al sumar muchos productos con descuentos sucesivos, los errores de redondeo pueden acumularse si no se redondea al final de la suma total.

---

## Evidencia (fragmentos de código y resultados de tests)

### Fragmento generado por Herramienta A (`solucion-antigravity` · `web/src/carrito/calcularTotal.ts`)

```ts
export interface ItemCarrito {
  precio: number;
  cantidad: number;
  descuento?: number;
}

export function calcularTotal(items: ItemCarrito[]): number {
  let total = 0;

  for (const item of items) {
    if (item.cantidad < 0) {
      throw new Error('Cantidad inválida');
    }

    const descuento = item.descuento ?? 0;
    const factorPrecio = 1 - descuento;
    const subtotal = item.precio * item.cantidad * factorPrecio;

    total += subtotal;
  }

  // Redondeo seguro a 2 decimales evitando imprecisiones de punto flotante IEEE 754
  return Math.round((total + Number.EPSILON) * 100) / 100;
}
```

### Resultado de tests · Herramienta A (`vitest run --reporter=verbose`)

```text
 ✓ web/src/carrito/calcularTotal.test.ts > calcularTotal > debe devolver 0 cuando el carrito está vacío 4ms
 ✓ web/src/carrito/calcularTotal.test.ts > calcularTotal > debe calcular correctamente el total para un producto con descuento 0ms
 ✓ web/src/carrito/calcularTotal.test.ts > calcularTotal > debe lanzar un Error con "Cantidad inválida" si alguna cantidad es negativa 1ms
 ✓ web/src/carrito/calcularTotal.test.ts > calcularTotal > debe redondear el total final a 2 decimales 0ms

 Test Files  1 passed (1)
      Tests  4 passed (4)
   Duration  704ms
```

### Fragmento generado por Herramienta B (`solucion-codex` · `web/src/carrito/calcularTotal.ts`)

```ts
export interface ItemCarrito {
  precio: number;
  cantidad: number;
  descuento?: number;
}

export function calcularTotal(items: ItemCarrito[]): number {
  const total = items.reduce((acumulado, item) => {
    if (item.cantidad < 0 || item.precio < 0) {
      throw new Error("Cantidad inválida");
    }

    return acumulado + item.precio * item.cantidad * (1 - (item.descuento ?? 0));
  }, 0);

  return Math.round((total + Number.EPSILON) * 100) / 100;
}
```

### Resultado de tests · Herramienta B (`vitest run --reporter=verbose`)

```text
 ✓ web/src/carrito/calcularTotal.test.ts > calcularTotal > devuelve cero para un carrito vacío 4ms
 ✓ web/src/carrito/calcularTotal.test.ts > calcularTotal > aplica el descuento y redondea el total a dos decimales 1ms
 ✓ web/src/carrito/calcularTotal.test.ts > calcularTotal > lanza un error si alguna cantidad es negativa 2ms
 ✓ web/src/carrito/calcularTotal.test.ts > calcularTotal > lanza un error si algún precio es negativo 1ms

 Test Files  1 passed (1)
      Tests  4 passed (4)
   Duration  635ms
```

---

## Para qué tarea usaría cada herramienta

- **Antigravity:**
  Ideal para desarrollo arquitectónico, inicialización de repositorios, configuración de entornos de testing y automatización end-to-end con agentes que pueden crear archivos, ejecutar comandos de terminal (`vitest`, `git`), verificar resultados en vivo y mantener coherencia contextual de proyectos completos.

- **Herramienta B (ChatGPT/Codex):**
  En esta sesión resultó útil para implementar la función, incorporar las convenciones de `AGENTS.md` y ejecutar los tests: los 4 casos pasaron en 658 ms. Para una comparación concluyente, el equipo debe evaluar también su flujo diario en el repositorio.
