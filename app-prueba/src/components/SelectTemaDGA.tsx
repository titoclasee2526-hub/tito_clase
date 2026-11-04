import { useState } from 'react';
// Importación de la hoja de estilos externa
import './SelectTemaDGA.css';

export  function SelectTemaDGA() {
  // Estado 1: tema actual ('azul' por defecto)
  const [colorTema, setColorTema] = useState<string>('azul');
  // Estado 2 (ampliación): número de cambios
  const [contadorCambios, setContadorCambios] = useState<number>(0);

  const nombreAlumno: string = "Daniel Gonzalez Alonso";

  // Cambia el tema y suma 1 al contador
  const cambiarTema = (nuevoColor: string) => {
    setColorTema(nuevoColor);
    setContadorCambios(contadorCambios + 1);
  };

  // Reset: vuelve a los valores iniciales
  const restablecer = () => {
    setColorTema('azul');
    setContadorCambios(0);
  };

  return (
    <div className="panel-contenedor">
      <h2>Control de Estilos Dinámicos</h2>
      <p><strong>Estudiante:</strong> {nombreAlumno}</p>
      <p><strong>Cambios realizados:</strong> {contadorCambios}</p>

      <div className="panel-botones">
        <button
          className={`btn-color ${colorTema === 'rojo' ? 'btn-activo' : ''}`}
          style={{ backgroundColor: '#e53e3e', color: 'white' }}
          onClick={() => cambiarTema('rojo')}
        >
          Rojo
        </button>

        <button
          className={`btn-color ${colorTema === 'verde' ? 'btn-activo' : ''}`}
          style={{ backgroundColor: '#38a169', color: 'white' }}
          onClick={() => cambiarTema('verde')}
        >
          Verde
        </button>

        <button
          className={`btn-color ${colorTema === 'azul' ? 'btn-activo' : ''}`}
          style={{ backgroundColor: '#3182ce', color: 'white' }}
          onClick={() => cambiarTema('azul')}
        >
          Azul
        </button>

        {/* Tema personalizado: morado */}
        <button
          className={`btn-color ${colorTema === 'morado' ? 'btn-activo' : ''}`}
          style={{ backgroundColor: '#805ad5', color: 'white' }}
          onClick={() => cambiarTema('morado')}
        >
          Personal
        </button>

        <button className="btn-color btn-reset" onClick={restablecer}>
          Reset
        </button>
      </div>

      <div className={`area-presentacion tema-${colorTema}`}>
        <h3>Vista Previa del Tema</h3>
        <p>El tema activo actualmente es: <strong>{colorTema.toUpperCase()}</strong></p>
        <p>Clase CSS aplicada: <code>area-presentacion tema-{colorTema}</code></p>

        {/* Solo aparece con más de 5 cambios */}
        {contadorCambios > 5 && (
          <div className="aviso-limite">¡Has probado más de 5 estilos!</div>
        )}
      </div>
    </div>
  );
}
export default SelectTemaDGA