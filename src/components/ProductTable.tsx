import type { Producto } from "../types/producto";

interface ProductTableProps {
  products: Producto[];
  isLoading?: boolean;
  emptyMessage?: string;
  showActions?: boolean;
  editingId?: string | null;
  onEdit?: (producto: Producto) => void;
  onDelete?: (id: string) => void;
}

export function ProductTable({
  products,
  isLoading = false,
  emptyMessage = "No hay productos para mostrar todavía.",
  showActions = true,
  editingId = null,
  onEdit,
  onDelete,
}: ProductTableProps) {
  if (isLoading) {
    return (
      <div className="empty-state">
        <p>Cargando productos...</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="empty-state">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="product-table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Categoría</th>
            <th className="num-col">Precio</th>
            <th className="num-col">Stock</th>
            <th>Proveedor (Map)</th>
            {showActions && <th className="actions-col">Acciones</th>}
          </tr>
        </thead>
        <tbody>
          {products.map((producto, index) => {
            const rowKey = producto.id ?? `${producto.nombre}-${index}`;
            const isRowEditing =
              Boolean(producto.id) && editingId === producto.id;

            return (
              <tr
                key={rowKey}
                className={isRowEditing ? "row-editing" : undefined}
              >
                <td className="cell-strong">{producto.nombre}</td>
                <td>
                  <span className="badge badge-neutral">
                    {producto.categoria}
                  </span>
                </td>
                <td className="num-col">${producto.precio.toFixed(2)}</td>
                <td className="num-col">
                  <span
                    className={`stock-pill ${
                      producto.stock > 0 ? "stock-ok" : "stock-empty"
                    }`}
                  >
                    {producto.stock}
                  </span>
                </td>
                <td>
                  {producto.proveedor ? (
                    <span className="provider-tag">
                      {producto.proveedor.nombre} · {producto.proveedor.ciudad}
                    </span>
                  ) : (
                    <span className="muted">—</span>
                  )}
                </td>
                {showActions && (
                  <td className="actions-col">
                    <div className="row-actions">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline"
                        onClick={() => onEdit?.(producto)}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-danger"
                        disabled={!producto.id}
                        onClick={() => producto.id && onDelete?.(producto.id)}
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
