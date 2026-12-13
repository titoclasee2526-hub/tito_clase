import React, { useState, useEffect } from 'react';
import type { Persona } from './PersonaCardDGA';

interface EditarUsuarioProps {
  personaEnEdicion: Persona | null;
  personas: Persona[]; // Ampliación: para validar email único
  onGuardarPersona: (persona: Omit<Persona, 'id'> | Persona) => void;
  onCancelarEdicion: () => void;
  departamentoPredeterminado: string;
}

export function EditarUsuarioDGA({
  personaEnEdicion,
  personas,
  onGuardarPersona,
  onCancelarEdicion,
  departamentoPredeterminado,
}: EditarUsuarioProps) {
  const [nombre, setNombre] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [departamento, setDepartamento] = useState<string>(departamentoPredeterminado);
  const [errorValidacion, setErrorValidacion] = useState<string>('');

  const limpiarFormulario = () => {
    setNombre('');
    setEmail('');
    setDepartamento(departamentoPredeterminado);
    setErrorValidacion('');
  };

  useEffect(() => {
    if (personaEnEdicion) {
      setNombre(personaEnEdicion.nombre);
      setEmail(personaEnEdicion.email);
      setDepartamento(personaEnEdicion.departamento);
      setErrorValidacion('');
    } else {
      limpiarFormulario();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [personaEnEdicion]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nombreLimpio = nombre.trim();
    const emailLimpio = email.trim();

    if (!nombreLimpio || !emailLimpio) {
      setErrorValidacion('Todos los campos son obligatorios.');
      return;
    }

    // Ampliación: email único (ignora a la propia persona en edición)
    const emailDuplicado = personas.some(
      (p) =>
        p.email.toLowerCase() === emailLimpio.toLowerCase() &&
        p.id !== personaEnEdicion?.id
    );
    if (emailDuplicado) {
      setErrorValidacion('Ese correo ya pertenece a otra persona.');
      return;
    }

    if (personaEnEdicion) {
      onGuardarPersona({
        ...personaEnEdicion, // conserva id y esFavorito
        nombre: nombreLimpio,
        email: emailLimpio,
        departamento,
      });
    } else {
      onGuardarPersona({
        nombre: nombreLimpio,
        email: emailLimpio,
        departamento,
      });
    }

    limpiarFormulario();
  };

  return (
    <div className={`card-formulario ${personaEnEdicion ? 'modo-edicion' : ''}`}>
      <h3>{personaEnEdicion ? '✏️ Editar Persona' : '➕ Alta de Persona'}</h3>

      <form onSubmit={handleSubmit}>
        <div className="campo-grupo">
          <label htmlFor="nombre">Nombre Completo:</label>
          <input
            id="nombre"
            type="text"
            className="campo-input"
            value={nombre}
            onChange={(e) => setNombre(e.currentTarget.value)}
            placeholder="Ej. Ana Belén Gómez"
          />
        </div>

        <div className="campo-grupo">
          <label htmlFor="email">Correo Electrónico:</label>
          <input
            id="email"
            type="email"
            className="campo-input"
            value={email}
            onChange={(e) => setEmail(e.currentTarget.value)}
            placeholder="ana@empresa.com"
          />
        </div>

        <div className="campo-grupo">
          <label htmlFor="dept">Departamento:</label>
          <select
            id="dept"
            className="campo-select"
            value={departamento}
            onChange={(e) => setDepartamento(e.currentTarget.value)}
          >
            <option value="Diseño & Multimedia">Diseño & Multimedia</option>
            <option value="Ingeniería & Software">Ingeniería & Software</option>
            <option value="Gestión & Operaciones">Gestión & Operaciones</option>
          </select>
        </div>

        {errorValidacion && (
          <p style={{ color: '#ef4444', fontSize: '0.8rem', margin: '5px 0' }}>
            {errorValidacion}
          </p>
        )}

        <div className="panel-botones-form">
          <button type="submit" className="btn-guardar">
            {personaEnEdicion ? 'Actualizar Ficha' : 'Guardar Ficha'}
          </button>

          {personaEnEdicion && (
            <button
              type="button"
              className="btn-cancelar"
              onClick={() => {
                limpiarFormulario();
                onCancelarEdicion();
              }}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}