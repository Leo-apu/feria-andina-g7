export interface ItemCarrito {
  precio: number;
  cantidad: number;
  descuento?: number;
}

/**
 * Calcula el total a pagar de una lista de ítems de carrito aplicando descuentos
 * y redondeando el resultado final a 2 decimales.
 *
 * @param items Lista de ítems en el carrito.
 * @returns Total redondeado a 2 decimales.
 * @throws Error con mensaje "Cantidad inválida" si algún ítem tiene cantidad negativa.
 */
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
