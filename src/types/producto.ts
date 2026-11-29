export interface Proveedor {
  nombre: string;
  ciudad: string;
}

export interface Producto {
  id?: string;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
  proveedor?: Proveedor;
}

export interface ProductoFormState {
  nombre: string;
  categoria: string;
  precio: string;
  stock: string;
  incluirProveedor: boolean;
  proveedorNombre: string;
  proveedorCiudad: string;
}

export const INITIAL_PRODUCT_FORM: ProductoFormState = {
  nombre: "",
  categoria: "",
  precio: "",
  stock: "",
  incluirProveedor: false,
  proveedorNombre: "",
  proveedorCiudad: "",
};
