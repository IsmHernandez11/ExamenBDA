import type { FormEvent } from "react";
import type { ProductoFormState } from "../types/producto";

interface ProductFormProps {
  form: ProductoFormState;
  isEditing: boolean;
  isSubmitting?: boolean;
  errorMessage?: string | null;
  successMessage?: string | null;
  onFieldChange: <K extends keyof ProductoFormState>(
    field: K,
    value: ProductoFormState[K],
  ) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCancelEdit: () => void;
}

export function ProductForm({
  form,
  isEditing,
  isSubmitting = false,
  errorMessage = null,
  successMessage = null,
  onFieldChange,
  onSubmit,
  onCancelEdit,
}: ProductFormProps) {
  return (
    <section className="card">
      <div className="card-header">
        <div>
          <h2 className="card-title">
            {isEditing ? "Editar producto" : "Registrar producto"}
          </h2>
          <p className="card-subtitle">
            {isEditing
              ? "Actualiza los valores del documento seleccionado en la colección productos."
              : "Completa los campos para agregar un nuevo documento a la colección productos."}
          </p>
        </div>
        {isEditing && (
          <span className="badge badge-warning">Modo edición</span>
        )}
      </div>

      {errorMessage && (
        <div className="alert alert-error" role="alert">
          {errorMessage}
        </div>
      )}

      {successMessage && (
        <div className="alert alert-success" role="status">
          {successMessage}
        </div>
      )}

      <form className="product-form" onSubmit={onSubmit} noValidate>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="producto-nombre">Nombre</label>
            <input
              id="producto-nombre"
              type="text"
              placeholder="Ej. Laptop HP"
              value={form.nombre}
              onChange={(e) => onFieldChange("nombre", e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="producto-categoria">Categoría</label>
            <input
              id="producto-categoria"
              type="text"
              list="categorias-sugeridas"
              placeholder="Ej. Tecnología"
              value={form.categoria}
              onChange={(e) => onFieldChange("categoria", e.target.value)}
            />
            <datalist id="categorias-sugeridas">
              <option value="Tecnología" />
              <option value="Accesorios" />
              <option value="Oficina" />
              <option value="Hogar" />
            </datalist>
          </div>

          <div className="form-field">
            <label htmlFor="producto-precio">Precio ($)</label>
            <input
              id="producto-precio"
              type="number"
              step="0.01"
              placeholder="Ej. 850"
              value={form.precio}
              onChange={(e) => onFieldChange("precio", e.target.value)}
            />
          </div>

          <div className="form-field">
            <label htmlFor="producto-stock">Stock</label>
            <input
              id="producto-stock"
              type="number"
              step="1"
              placeholder="Ej. 10"
              value={form.stock}
              onChange={(e) => onFieldChange("stock", e.target.value)}
            />
          </div>
        </div>

        <div className="provider-box">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={form.incluirProveedor}
              onChange={(e) =>
                onFieldChange("incluirProveedor", e.target.checked)
              }
            />
            <span>Incluir datos del proveedor (campo Map)</span>
          </label>

          {form.incluirProveedor && (
            <div className="form-grid provider-grid">
              <div className="form-field">
                <label htmlFor="proveedor-nombre">Nombre del proveedor</label>
                <input
                  id="proveedor-nombre"
                  type="text"
                  placeholder="Ej. Distribuidora ABC"
                  value={form.proveedorNombre}
                  onChange={(e) =>
                    onFieldChange("proveedorNombre", e.target.value)
                  }
                />
              </div>

              <div className="form-field">
                <label htmlFor="proveedor-ciudad">Ciudad del proveedor</label>
                <input
                  id="proveedor-ciudad"
                  type="text"
                  placeholder="Ej. Quito"
                  value={form.proveedorCiudad}
                  onChange={(e) =>
                    onFieldChange("proveedorCiudad", e.target.value)
                  }
                />
              </div>
            </div>
          )}
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Guardando..."
              : isEditing
                ? "Guardar cambios"
                : "Registrar producto"}
          </button>

          {isEditing && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancelEdit}
              disabled={isSubmitting}
            >
              Cancelar edición
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
