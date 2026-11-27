export interface ItemCarrito {
  precio: number;
  cantidad: number;
  descuento?: number;
}

/**
 * Calcula el total del carrito aplicando los descuentos y redondeando a dos decimales.
 * @throws {Error} Si una cantidad o un precio es negativo.
 */
export function calcularTotal(items: ItemCarrito[]): number {
  const total = items.reduce((acumulado, item) => {
    if (item.cantidad < 0 || item.precio < 0) {
      throw new Error("Cantidad inválida");
    }

    return acumulado + item.precio * item.cantidad * (1 - (item.descuento ?? 0));
  }, 0);

  return Math.round((total + Number.EPSILON) * 100) / 100;
}
