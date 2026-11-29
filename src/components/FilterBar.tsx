interface FilterBarProps {
  onlyTechAvailable: boolean;
  onToggleTechAvailable: (enabled: boolean) => void;
}

export function FilterBar({
  onlyTechAvailable,
  onToggleTechAvailable,
}: FilterBarProps) {
  return (
    <div className="filter-bar">
      <label className="filter-toggle">
        <input
          type="checkbox"
          checked={onlyTechAvailable}
          onChange={(e) => onToggleTechAvailable(e.target.checked)}
        />
        <span>
          Mostrar solo categoría <strong>Tecnología</strong> con{" "}
          <strong>stock &gt; 0</strong> (orden ascendente por stock)
        </span>
      </label>

      <span
        className={`badge ${onlyTechAvailable ? "badge-accent" : "badge-neutral"}`}
      >
        {onlyTechAvailable ? "Filtro Firestore activo" : "Todos los productos"}
      </span>
    </div>
  );
}
