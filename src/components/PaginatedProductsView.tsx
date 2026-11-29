import type { Producto } from "../types/producto";
import { ProductTable } from "./ProductTable";

interface PaginatedProductsViewProps {
  products: Producto[];
  currentPage: number;
  hasPrev: boolean;
  hasNext: boolean;
  isLoading?: boolean;
  onPrevPage: () => void;
  onNextPage: () => void;
}

export function PaginatedProductsView({
  products,
  currentPage,
  hasPrev,
  hasNext,
  isLoading = false,
  onPrevPage,
  onNextPage,
}: PaginatedProductsViewProps) {
  return (
    <section className="card">
      <div className="card-header">
        <div>
          <h2 className="card-title">Listado paginado por cursores</h2>
          <p className="card-subtitle">
            Vista independiente de máximo 5 productos por página usando
            cursores de Firestore.
          </p>
        </div>
        <span className="badge badge-neutral">Página {currentPage}</span>
      </div>

      <ProductTable
        products={products}
        isLoading={isLoading}
        showActions={false}
        emptyMessage="Conecta tu consulta paginada (limit(5) + startAfter) para mostrar esta página."
      />

      <div className="pagination-controls">
        <button
          type="button"
          className="btn btn-secondary"
          disabled={!hasPrev || isLoading}
          onClick={onPrevPage}
        >
          ← Anterior
        </button>

        <span className="pagination-info">Página {currentPage}</span>

        <button
          type="button"
          className="btn btn-secondary"
          disabled={!hasNext || isLoading}
          onClick={onNextPage}
        >
          Siguiente →
        </button>
      </div>
    </section>
  );
}
