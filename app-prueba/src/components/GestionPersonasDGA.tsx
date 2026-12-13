import { useState } from 'react';
import { PersonaCardDGA } from './PersonaCardDGA';
import type { Persona } from './PersonaCardDGA';
import { EditarUsuarioDGA } from './EditarUsuarioDGA';
import './GestionPersonasDGA.css';

export function GestionPersonasDGA() {
  const nombreAlumno: string = "Daniel Gonzalez Alonso";

  const [personas, setPersonas] = useState<Persona[]>([
    { id: 1, nombre: 'Marcos Alonso', email: 'marcos@empresa.com', departamento: 'Diseño & Multimedia' },
    { id: 2, nombre: 'Elena Prieto', email: 'elena@empresa.com', departamento: 'Ingeniería & Software' },
  ]);

  const [personaEnEdicion, setPersonaEnEdicion] = useState<Persona | null>(null);

  // Ampliación: filtro por departamento
  const [filtroDepartamento, setFiltroDepartamento] = useState<string>('todos');

  // Inicial D (A-F): Diseño & Multimedia | tema-esmeralda
  const departamentoPredeterminado: string = 'Diseño & Multimedia';
  const temaClase: string = 'tema-esmeralda';

  const manejarGuardarPersona = (datosPersona: Omit<Persona, 'id'> | Persona) => {
    if ('id' in datosPersona) {
      setPersonas(
        personas.map((p) => (p.id === datosPersona.id ? (datosPersona as Persona) : p))
      );
      setPersonaEnEdicion(null);
    } else {
      const nuevaPersona: Persona = { ...datosPersona, id: Date.now() };
      setPersonas([...personas, nuevaPersona]);
    }
  };

  const manejarEliminarPersona = (id: number) => {
    setPersonas(personas.filter((p) => p.id !== id));
    if (personaEnEdicion?.id === id) {
      setPersonaEnEdicion(null);
    }
  };

  // Ampliación: conmutar favorito de forma inmutable
  const manejarToggleFavorito = (id: number) => {
    setPersonas(
      personas.map((p) => (p.id === id ? { ...p, esFavorito: !p.esFavorito } : p))
    );
  };

  const personasFiltradas =
    filtroDepartamento === 'todos'
      ? personas
      : personas.filter((p) => p.departamento === filtroDepartamento);

  return (
    <div className={`gestion-contenedor ${temaClase}`}>
      <header className="cabecera-gestion">
        <h2>Práctica 05.02: Edición de Estado y Formularios Controlados</h2>
        <p><strong>Estudiante:</strong> {nombreAlumno}</p>
        <p><small>Total de fichas registradas: {personas.length}</small></p>
      </header>

      <div className="layout-personas">
        <EditarUsuarioDGA
          personaEnEdicion={personaEnEdicion}
          personas={personas}
          onGuardarPersona={manejarGuardarPersona}
          onCancelarEdicion={() => setPersonaEnEdicion(null)}
          departamentoPredeterminado={departamentoPredeterminado}
        />

        <div>
          {/* Filtro por departamento */}
          <div className="filtro-departamento">
            <label htmlFor="filtro-dept">Filtrar por departamento: </label>
            <select
              id="filtro-dept"
              className="campo-select"
              value={filtroDepartamento}
              onChange={(e) => setFiltroDepartamento(e.currentTarget.value)}
            >
              <option value="todos">Todos</option>
              <option value="Diseño & Multimedia">Diseño & Multimedia</option>
              <option value="Ingeniería & Software">Ingeniería & Software</option>
              <option value="Gestión & Operaciones">Gestión & Operaciones</option>
            </select>
          </div>

          <div className="rejilla-tarjetas">
            {personasFiltradas.length === 0 ? (
              <p style={{ color: '#94a3b8', fontStyle: 'italic' }}>
                No hay personas que mostrar. Añade una ficha o cambia el filtro.
              </p>
            ) : (
              personasFiltradas.map((persona) => (
                <PersonaCardDGA
                  key={persona.id}
                  persona={persona}
                  estaEnEdicion={personaEnEdicion?.id === persona.id}
                  onSeleccionarParaEditar={setPersonaEnEdicion}
                  onEliminarPersona={manejarEliminarPersona}
                  onToggleFavorito={manejarToggleFavorito}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default GestionPersonasDGA;