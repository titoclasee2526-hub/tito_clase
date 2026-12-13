// ============================================================
// APP.TSX
// Práctica 02.24 / 04.01 -> gestor de equipos (formulario + lista)
// Práctica 04.03         -> pasar datos a ServerCardDGA por props
// Práctica 04.05         -> lifting state up, .map() con key, filtrado
//                           derivado, buscador, eliminar, empty state
// ============================================================
import { useState } from "react";
import FormularioEquipoDGA from "./components/FormularioEquipoDGA.tsx";
import "./estilos.css";
import ServerCardDGA, { type ServerData } from "./components/ServerCardDGA.tsx";
import EquipoItemDGA from "./components/EquipoItemDGA.tsx";

// [Práctica de equipos] Tipo de datos de un equipo
export interface EquipoType {
  id: string;
  nombre: string;
  estado: "operativo" | "averiado";
  enReparacion: boolean;
}

// [04.05] Tipo del filtro: "todos" + los estados posibles de un servidor.
// ServerData["estado"] reutiliza el tipo existente (no se repite a mano).
type Filtro = "todos" | ServerData["estado"];

export default function App() {
  // ---------- BLOQUE EQUIPOS (prácticas anteriores) ----------
  const [equipos, setEquipos] = useState<EquipoType[]>([
    {
      id: crypto.randomUUID(), // genera un id único
      nombre: "Portátil principal - Daniel Gonzalez Alonso - DGA",
      estado: "operativo",
      enReparacion: false,
    },
  ]);

  // INMUTABILIDAD: nunca se modifica el array con push; se crea uno nuevo
  const agregarEquipo = (nuevoEquipo: EquipoType) => {
    setEquipos([...equipos, nuevoEquipo]); // spread: copia + nuevo elemento
  };

  // .filter() devuelve un array nuevo SIN el elemento con ese id
  const eliminarEquipo = (id: string) => {
    setEquipos(equipos.filter((equipo) => equipo.id !== id));
  };

  // .map() recorre y devuelve un array nuevo; solo cambia el equipo
  // que coincide ({...equipo} copia el objeto y se sobrescribe un campo)
  const toggleReparacion = (id: string) => {
    setEquipos(
      equipos.map((equipo) =>
        equipo.id === id
          ? { ...equipo, enReparacion: !equipo.enReparacion }
          : equipo,
      ),
    );
  };

  // ---------- BLOQUE SERVIDORES (04.05) ----------

  // [04.05 Paso 1] LIFTING STATE UP: el array maestro vive aquí, en el padre,
  // para poder filtrar, contar y eliminar desde un único sitio.
  const [servidores, setServidores] = useState<ServerData[]>([
    { id: 'srv-001', nombre: 'SRV-DB-PROD Daniel Gonzalez Alonso', estado: 'online', metrics: { cpu: '45', ram: 32, almacenamiento: '2TB' }, requiresUpdate: true, alertMessage: 'Actualizacion de parches programada' },
    { id: 'srv-002', nombre: 'SRV-WEB-PROD Daniel Gonzalez Alonso', estado: 'maintenance', metrics: { cpu: '30', ram: 12, almacenamiento: '512GB' }, requiresUpdate: false, alertMessage: 'Mantenimiento programado para el 15/09/2024' },
    { id: 'srv-003', nombre: 'SRV-APP-PROD Daniel Gonzalez Alonso', estado: 'offline', metrics: { cpu: '0', ram: 8, almacenamiento: '256GB' }, requiresUpdate: true, alertMessage: 'Sin respuesta a ping desde las 16:54' },
    { id: 'srv-004', nombre: 'SRV-BACKUP-PROD Daniel Gonzalez Alonso', estado: 'online', metrics: { cpu: '20', ram: 16, almacenamiento: '1TB' }, requiresUpdate: false, alertMessage: 'Backup completado correctamente' },
  ]);

  // Estados de la interfaz: filtro activo y texto del buscador
  const [filtroEstado, setFiltroEstado] = useState<Filtro>('todos');
  const [busqueda, setBusqueda] = useState<string>('');

  // ------------------------------------------------------------
  // [04.05] FUNCIÓN IMPORTANTE: cambiarEstadoServidor
  // La llama la tarjeta (onChangeStatus) cuando la actualización tiene éxito.
  // Usa la forma funcional de setServidores (recibe el valor ACTUAL), y
  // .map() para modificar solo el servidor con ese id sin mutar el array.
  // CORREGIDO: además de cambiar el estado, pone requiresUpdate a false;
  // si no, el botón "Actualizacion Pendiente" no desaparecería tras el éxito.
  // ------------------------------------------------------------
  const cambiarEstadoServidor = (id: string, nuevoEstado: ServerData['estado']) => {
    setServidores((servidoresActuales) =>
      servidoresActuales.map((servidor) =>
        servidor.id === id
          ? { ...servidor, estado: nuevoEstado, requiresUpdate: false }
          : servidor,
      ),
    );
  };

  // [04.05 ampliación] Eliminación inmutable: .filter() deja pasar todos
  // los servidores EXCEPTO el que tiene ese id
  const eliminarServidor = (id: string) => {
    setServidores((srv) => srv.filter((s) => s.id !== id));
  };

  // ------------------------------------------------------------
  // [04.05 Paso 2] FILTRADO DERIVADO (concepto clave de examen)
  // NO se guarda en un useState: se CALCULA en cada render a partir de
  // servidores + filtroEstado + busqueda. Así nunca hay datos duplicados
  // ni desincronizados.
  // Un servidor se muestra si cumple LAS DOS condiciones (&&):
  //   1) el filtro es "todos" o coincide con su estado
  //   2) su nombre contiene el texto buscado (sin distinguir mayúsculas)
  // ------------------------------------------------------------
  const servidoresVisibles = servidores.filter(
    (s) =>
      (filtroEstado === 'todos' || s.estado === filtroEstado) &&
      s.nombre.toLowerCase().includes(busqueda.trim().toLowerCase()),
  );

  // [04.05] Contador derivado para el título (también sin useState)
  const totalOnline = servidores.filter((s) => s.estado === 'online').length;

  return (
    <main className="app-contenedor">
      <h1>Gestor de Inventario IT - DGA</h1>

      {/* ---------- EQUIPOS (prácticas anteriores) ---------- */}
      <FormularioEquipoDGA onNuevoEquipo={agregarEquipo} />

      <section className="lista-equipos">
        <h2>Lista de Equipos</h2>
        <div className="equipos-grid">
          {/* key = id único para que React identifique cada elemento */}
          {equipos.map((equipo) => (
            <EquipoItemDGA
              key={equipo.id}
              equipo={equipo}
              onEliminar={eliminarEquipo}
              onToggleReparacion={toggleReparacion}
            />
          ))}
        </div>
      </section>

      {/* ---------- SERVIDORES (04.05) ---------- */}
      <section className="panel-servidores">
        <div className="panel-cabecera">
          <h2>
            Monitorizacion de Servidores ({totalOnline}/{servidores.length} Online)
          </h2>

          {/* [04.05 ampliación] Input CONTROLADO: su valor lo manda el estado
              (value) y cada tecla lo actualiza (onChange). Al cambiar
              busqueda, React recalcula servidoresVisibles automáticamente. */}
          <input
            type="search"
            className="buscador"
            placeholder="Buscar servidor por nombre..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          {/* [04.05] Botones de filtro generados con .map() sobre un array fijo.
              "as const" hace que TypeScript trate los textos como literales
              (no como string genérico), compatible con el tipo Filtro. */}
          <div className="filtros-barra">
            {(['todos', 'online', 'offline', 'maintenance'] as const).map((estado) => (
              <button
                key={estado}
                type="button"
                className={`btn-filtro ${filtroEstado === estado ? 'activo' : ''}`}
                onClick={() => setFiltroEstado(estado)}
              >
                {estado}
              </button>
            ))}
          </div>
        </div>

        {/* [04.05] EMPTY STATE: renderizado condicional con ternario.
            Si no hay resultados -> mensaje; si los hay -> cuadrícula */}
        {servidoresVisibles.length === 0 ? (
          <p className="empty-state">
            No se encontraron servidores que coincidan con los criterios de búsqueda y filtro
            {busqueda && ` (búsqueda "${busqueda}")`}.
          </p>
        ) : (
          // [04.05] CSS Grid responsivo (auto-fill + minmax)
          <div className="servers-grid">
            {/* [04.05] .map() con key={server.id}: NUNCA el índice del array.
                [04.03] Cada tarjeta recibe sus datos por props.
                [04.05] Se pasan funciones como props (callbacks) para que
                la hija pueda avisar al padre. */}
            {servidoresVisibles.map((server) => (
              <ServerCardDGA
                key={server.id}
                serverData={server}
                onChangeStatus={cambiarEstadoServidor}
                onDelete={eliminarServidor}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}