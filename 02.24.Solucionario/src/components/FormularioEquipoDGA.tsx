import { useState } from "react";
import type { EquipoType } from "../App";
import "../estilos.css";

// Define las propiedades que recibirá el componente FormularioEquipoFIHG
interface FormularioEquipoProps {
  onNuevoEquipo: (equipo: EquipoType) => void;
}

export default function FormularioEquipoFIHG({
  onNuevoEquipo,
}: FormularioEquipoProps) {
  // Estado local para manejar los campos del formulario y el error
  const [nombre, setNombre] = useState("");
  const [estado, setEstado] = useState<"operativo" | "averiado">("operativo");
  const [error, setError] = useState(false);
  

  // Función para manejar el envío del formulario
  const handleSubmit = (e: React.FormEvent) => {
    // Evita que la página se recargue al enviar el formulario
    e.preventDefault();
    // Validación: el nombre del equipo no puede estar vacío
    if (nombre.trim() === "") {
      setError(true);
      return;
    }

    // Si la validación pasa, se crea un nuevo equipo y se llama a la función onNuevoEquipo
    setError(false);

    // Crear un nuevo objeto de tipo EquipoType con un ID único
    const nuevoEquipo: EquipoType = {
      id: crypto.randomUUID(),
      nombre: nombre.trim(),
      estado,
      enReparacion: false,
    };

    // Llamar a la función pasada como prop para agregar el nuevo equipo
    onNuevoEquipo(nuevoEquipo);
    // Limpiar los campos del formulario después de agregar el equipo
    setNombre("");
    setEstado("operativo");
  };

  return (
    <form onSubmit={handleSubmit} className="formulario-contenedor">
      <h3>Añadir Nuevo Equipo</h3>
      <div className="formulario-grupo">
        <input
          type="text"
          placeholder="Nombre o descripción del equipo"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="formulario-input"
        />
        <select
          value={estado}
          onChange={(e) =>
            setEstado(e.target.value as "operativo" | "averiado")
          }
          className="formulario-select"
        >
          <option value="operativo">Operativo</option>
          <option value="averiado">Averiado</option>
        </select>
        <button type="submit" className="formulario-boton">
          Añadir Equipo
        </button>
      </div>
      {error && (
        <p className="formulario-error">
          El nombre del equipo no puede estar vacío.
        </p>
      )}
    </form>
  );
}