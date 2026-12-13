import { useState } from 'react';
import { HijoADGA } from './HijoADGA';
import type { UsuarioRegistro } from './HijoADGA';
import { HijoBDGA } from './HijoBDGA';
import './EjStateByPropsDGA.css';

export function EjStateByPropsDGA() {
  const nombreAlumno: string = "Daniel Gonzalez Alonso";

  // ESTADO GLOBAL / ÚNICA FUENTE DE VERDAD
  const [usuarios, setUsuarios] = useState<UsuarioRegistro[]>([]);

  // Inicial D (A-F): Desarrollador Frontend | tema-violeta
  const rolPredeterminado: string = 'Desarrollador Frontend';
  const temaClase: string = 'tema-violeta';

  const manejarAgregarUsuario = (nuevoUsuario: UsuarioRegistro) => {
    setUsuarios([...usuarios, nuevoUsuario]);
  };

  const manejarEliminarUsuario = (idAEliminar: number) => {
    setUsuarios(usuarios.filter((item) => item.id !== idAEliminar));
  };

  // Ampliación: conmutar activo/inactivo de forma inmutable con .map()
  const manejarToggleActivo = (id: number) => {
    const nuevosUsuarios = usuarios.map((u) =>
      u.id === id ? { ...u, activo: !u.activo } : u
    );
    const modificado = nuevosUsuarios.find((u) => u.id === id);
    console.log(`Usuario ${id} (${modificado?.nombre}) -> activo: ${modificado?.activo}`);
    setUsuarios(nuevosUsuarios);
  };

  // Ampliación: métricas derivadas (no necesitan estado)
  const totalActivos = usuarios.filter((u) => u.activo).length;
  const totalInactivos = usuarios.length - totalActivos;

  return (
    <div className={`padre-contenedor ${temaClase}`}>
      <header className="cabecera-padre">
        <h2>Práctica 05.01: Comunicación Hijo ➔ Padre y Levantamiento de Estado</h2>
        <p><strong>Estudiante:</strong> {nombreAlumno}</p>
        <p><small>Registros globales en el Padre: <strong>{usuarios.length}</strong></small></p>

        <div className="resumen-metricas">
          <span className="metrica metrica-activos">Activos: {totalActivos}</span>
          <span className="metrica metrica-inactivos">Inactivos: {totalInactivos}</span>
        </div>
      </header>

      <div className="grid-comunicacion">
        <HijoADGA
          onAgregarUsuario={manejarAgregarUsuario}
          rolPredeterminado={rolPredeterminado}
        />

        <HijoBDGA
          usuarios={usuarios}
          onEliminarUsuario={manejarEliminarUsuario}
          onToggleActivo={manejarToggleActivo}
        />
      </div>
    </div>
  );
}

export default EjStateByPropsDGA;