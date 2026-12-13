export interface Persona {
  id: number;
  nombre: string;
  email: string;
  departamento: string;
  esFavorito?: boolean; // Ampliación
}

interface PersonaCardProps {
  persona: Persona;
  estaEnEdicion: boolean;
  onSeleccionarParaEditar: (persona: Persona) => void;
  onEliminarPersona: (id: number) => void;
  onToggleFavorito: (id: number) => void; // Ampliación
}

export function PersonaCardDGA({
  persona,
  estaEnEdicion,
  onSeleccionarParaEditar,
  onEliminarPersona,
  onToggleFavorito,
}: PersonaCardProps) {
  return (
    <div className={`tarjeta-persona ${estaEnEdicion ? 'en-edicion' : ''}`}>
      <div>
        <div className="persona-header">
          <div className="persona-nombre">{persona.nombre}</div>
          <div className="persona-dept">📂 {persona.departamento}</div>
        </div>
        <p className="persona-email">✉️ {persona.email}</p>
      </div>

      <div className="acciones-tarjeta">
        <button
          className={`btn-accion-card ${persona.esFavorito ? 'btn-fav-activo' : 'btn-fav'}`}
          onClick={() => onToggleFavorito(persona.id)}
        >
          {persona.esFavorito ? '⭐ Favorito' : '🤍 Agregar a favoritos'}
        </button>
        <button
          className="btn-accion-card btn-editar-card"
          onClick={() => onSeleccionarParaEditar(persona)}
        >
          ✏️ Editar
        </button>
        <button
          className="btn-accion-card btn-eliminar-card"
          onClick={() => onEliminarPersona(persona.id)}
        >
          🗑️
        </button>
      </div>
    </div>
  );
}