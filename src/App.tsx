import { useState, type FormEvent } from "react";
import "./App.css";
import { FilterBar } from "./components/FilterBar";
import { PaginatedProductsView } from "./components/PaginatedProductsView";
import { ProductForm } from "./components/ProductForm";
import { ProductTable } from "./components/ProductTable";
import {
  INITIAL_PRODUCT_FORM,
  type Producto,
  type ProductoFormState,
} from "./types/producto";

export function App() {
  const [form, setForm] = useState<ProductoFormState>(INITIAL_PRODUCT_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Estados de la vista principal (tiempo real / consulta filtrada)
  const [products] = useState<Producto[]>([]);
  const [onlyTechAvailable, setOnlyTechAvailable] = useState(false);

  // Estados de la vista paginada (Actividad 5)
  const [paginatedProducts] = useState<Producto[]>([]);
  const [currentPage] = useState(1);

  const handleFieldChange = <K extends keyof ProductoFormState>(
    field: K,
    value: ProductoFormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    // TODO (Estudiante - Actividad 1 y 2):
    // 1. Validar que nombre no esté vacío y que precio y stock no sean negativos.
    // 2. Si editingId es null, usar addDoc() en la colección "productos" (incluyendo proveedor Map si corresponde).
    // 3. Si editingId existe, usar updateDoc() sobre ese documento.
    setErrorMessage(
      "Conecta tu lógica de Firestore (addDoc / updateDoc) en handleSubmit.",
    );
  };

  const handleStartEdit = (producto: Producto) => {
    setEditingId(producto.id ?? null);
    setErrorMessage(null);
    setSuccessMessage(null);
    setForm({
      nombre: producto.nombre,
      categoria: producto.categoria,
      precio: String(producto.precio),
      stock: String(producto.stock),
      incluirProveedor: Boolean(producto.proveedor),
      proveedorNombre: producto.proveedor?.nombre ?? "",
      proveedorCiudad: producto.proveedor?.ciudad ?? "",
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setErrorMessage(null);
    setSuccessMessage(null);
    setForm(INITIAL_PRODUCT_FORM);
  };

  const handleDelete = (_id: string) => {
    // TODO (Estudiante - Actividad 2):
    // Implementar deleteDoc() para eliminar el documento seleccionado en Firestore.
    setErrorMessage("Conecta tu lógica de Firestore (deleteDoc) en handleDelete.");
  };

  const handleToggleTechAvailable = (enabled: boolean) => {
    setOnlyTechAvailable(enabled);
    // TODO (Estudiante - Actividad 3 y 4):
    // Reconstruir la consulta de Firestore con query(), where("categoria", "==", "Tecnología"),
    // where("stock", ">", 0) y orderBy("stock", "asc") dentro de tu useEffect con onSnapshot().
  };

  const handlePrevPage = () => {
    // TODO (Estudiante - Actividad 5):
    // Cargar la página anterior usando los cursores conservados en tu aplicación.
  };

  const handleNextPage = () => {
    // TODO (Estudiante - Actividad 5):
    // Cargar la página siguiente usando limit(5), orderBy estable y startAfter().
  };

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <h1 className="app-title">MiniStock</h1>
          <p className="app-subtitle">
            Sistema de Inventario · React + TypeScript + Cloud Firestore
          </p>
        </div>
        <div className="header-status">
          <span className="status-dot" />
          <span>Colección: productos</span>
        </div>
      </header>

      <ProductForm
        form={form}
        isEditing={editingId !== null}
        errorMessage={errorMessage}
        successMessage={successMessage}
        onFieldChange={handleFieldChange}
        onSubmit={handleSubmit}
        onCancelEdit={handleCancelEdit}
      />

      <section className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Inventario de productos</h2>
            <p className="card-subtitle">
              Listado principal sincronizado en tiempo real y con consulta
              filtrada en Firestore.
            </p>
          </div>
          <span className="badge badge-accent">Tiempo real</span>
        </div>

        <FilterBar
          onlyTechAvailable={onlyTechAvailable}
          onToggleTechAvailable={handleToggleTechAvailable}
        />

        <ProductTable
          products={products}
          editingId={editingId}
          emptyMessage="Conecta onSnapshot() sobre la colección productos para visualizar el inventario aquí."
          onEdit={handleStartEdit}
          onDelete={handleDelete}
        />
      </section>

      <PaginatedProductsView
        products={paginatedProducts}
        currentPage={currentPage}
        hasPrev={false}
        hasNext={false}
        onPrevPage={handlePrevPage}
        onNextPage={handleNextPage}
      />
    </main>
  );
}

export default App;
