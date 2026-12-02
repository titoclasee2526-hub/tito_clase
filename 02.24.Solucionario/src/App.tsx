import { useState } from "react";
import FormularioEquipoDGA from "./components/FormularioEquipoDGA.tsx";
import EquipoItemFIHG from "./components/EquipoItemDGA.tsx";
import "./estilos.css";
import ServerCard from "./components/ServerCardDGA.tsx";

// Define el tipo de datos para un equipo
export interface EquipoType {
  id: string;
  nombre: string;
  estado: "operativo" | "averiado";
  enReparacion: boolean;
}

export default function App() {
  // Estado inicial de la lista de equipos
  const [equipos, setEquipos] = useState<EquipoType[]>([
    {
      id: crypto.randomUUID(),
      nombre:
        "Portátil principal - Daniel Gonzalez Alonso - DGA",
      estado: "operativo",
      enReparacion: false,
    },
  ]);

  // Función para agregar un nuevo equipo a la lista
  const agregarEquipo = (nuevoEquipo: EquipoType) => {
    // Inmutabilidad: crear un nuevo array con el equipo agregado
    setEquipos([...equipos, nuevoEquipo]);
  };

  // Función para eliminar un equipo de la lista
  const eliminarEquipo = (id: string) => {
    // Inmutabilidad: crear un nuevo array filtrando el equipo a eliminar
    setEquipos(equipos.filter((equipo) => equipo.id !== id));
  };

  // Función para alternar el estado de reparación de un equipo
  const toggleReparacion = (id: string) => {
    // Inmutabilidad: crear un nuevo array con el estado de reparación alternado para el equipo correspondiente
    setEquipos(
      equipos.map((equipo) =>
        equipo.id === id
          ? { ...equipo, enReparacion: !equipo.enReparacion }
          : equipo,
      ),
    );
  };

  return (
    <main className="app-contenedor">
      <h1>Gestor de Inventario IT - DGA</h1>

      <FormularioEquipoDGA onNuevoEquipo={agregarEquipo} />

      <section className="lista-equipos">
        <h2>Lista de Equipos</h2>
        <div className="equipos-grid">
          {equipos.map((equipo) => (
            <EquipoItemFIHG
              key={equipo.id}
              equipo={equipo}
              onEliminar={eliminarEquipo}
              onToggleReparacion={toggleReparacion}
            />
          ))}
        </div>
      </section>
      <ServerCard />
    </main>
  );
}