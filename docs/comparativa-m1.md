# Comparativa M1 · calcularTotal

## Herramientas usadas
- **Herramienta A:** Antigravity (Google DeepMind) en la rama `solucion-antigravity`.
- **Herramienta B:** *(A definir por el equipo: ej. GitHub Copilot / Cursor)* en su respectiva rama.

---

## Comparación

| Criterio | Herramienta A (Antigravity) | Herramienta B (Por completar) |
|---|---|---|
| **Tiempo hasta una versión aceptable** | Inmediato (1 turno). Generó la función con tipado estricto en TypeScript y la suite completa de tests en menos de 1 minuto. | *Completar tiempo y turnos necesarios* |
| **Correcciones necesarias** | Ninguna en la lógica central. Se verificó que el redondeo utilizara `Number.EPSILON` para evitar errores de coma flotante IEEE 754. | *Completar si requirió prompts adicionales o correcciones manuales* |
| **Tests (¿pasan? ¿cubren casos borde?)** | Pasan al 100% (4/4 tests en 710ms con Vitest). Cubre carrito vacío, producto con descuento, cantidad negativa y precisión de redondeo a 2 decimales. | *Completar si pasaron de primera o fallaron* |
| **Fidelidad a AGENTS.md** | Alta: respetó las convenciones de tipado estricto, nombres en camelCase, modularización en `web/src/carrito/`, idioma español y sin dependencias innecesarias. | *Completar fidelidad a las reglas definidas* |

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

### En Herramienta B:
*(Espacio reservado para documentar la experiencia cuando ejecuten el prompt en la segunda herramienta)*

---

## Un caso borde que el prompt no contemplaba

El prompt contemplaba la validación de `cantidad < 0`, pero omitió varios casos críticos de dominio comercial:

1. **Rango de descuento inválido:** El enunciado indica *"donde descuento va de 0 a 1"*, pero no aclara qué ocurre si se envía un valor fuera de ese rango (por ejemplo `descuento = 1.5`, que provocaría un precio negativo, o `descuento = -0.2`, que incrementaría el precio artificialmente).
2. **Precios negativos o no numéricos:** No se contempló validar si `precio < 0` o si vienen valores `NaN` / `null`.
3. **Imprecisión de punto flotante acumulada:** Al sumar muchos productos con descuentos sucesivos, los errores de redondeo pueden acumularse si no se redondea al final de la suma total.

---

## Para qué tarea usaría cada herramienta

- **Antigravity:**
  Ideal para desarrollo arquitectónico, inicialización de repositorios, configuración de entornos de testing y automatización end-to-end con agentes que pueden crear archivos, ejecutar comandos de terminal (`vitest`, `git`), verificar resultados en vivo y mantener coherencia contextual de proyectos completos.

- **Herramienta B (Copilot / Cursor):**
  *(Completar con la conclusión del equipo al comparar ambas herramientas en el flujo de trabajo diario)*.
