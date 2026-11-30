import type { EquipoType } from "../App";
import "../estilos.css";

// Define las propiedades que recibirá el componente EquipoItemFIHG
interface EquipoItemProps {
  equipo: EquipoType;
  onEliminar: (id: string) => void;
  onToggleReparacion: (id: string) => void;
}

export default function EquipoItemFIHG({
  equipo,
  onEliminar,
  onToggleReparacion,
}: EquipoItemProps) {
  // Determina las clases CSS basadas en el estado del equipo
  const claseEstado =
    equipo.estado === "operativo" ? "equipo-operativo" : "equipo-averiado";
  const claseTextoEstado =
    equipo.estado === "operativo" ? "texto-operativo" : "texto-averiado";
  const claseReparacion = equipo.enReparacion ? "equipo-en-reparacion" : "";

  return (
    <div className={`equipo-contenedor ${claseEstado} ${claseReparacion}`}>
      <div>
        <span className={`equipo-estado ${claseTextoEstado}`}>
          [{equipo.estado}]
        </span>
        {equipo.nombre}
      </div>
      <div className="equipo-acciones">
        <button
          onClick={() => onToggleReparacion(equipo.id)}
          className="btn-accion"
        >
          {equipo.enReparacion ? "Fin Reparación" : "Enviar a Reparar"}
        </button>
        <button
          onClick={() => onEliminar(equipo.id)}
          className="btn-accion btn-eliminar"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}