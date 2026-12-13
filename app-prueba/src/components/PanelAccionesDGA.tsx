import { useState } from 'react';
import { MostrarInputDGA } from './MostrarInputDGA';
import { OperarBotonesDGA } from './OperarBotonesDGA';
import './PanelAccionesDGA.css';

export function PanelAccionesDGA() {
  const nombreAlumno: string = "Daniel Gonzalez Alonso";

  const [texto, setTexto] = useState<string>('');
  const [textoAnterior, setTextoAnterior] = useState<string>('');

  // Inicial D (A-F): Duplicar Texto | tema-rojo
  const temaClase: string = 'tema-rojo';
  const etiquetaEspecial: string = 'Duplicar Texto';

  // Guarda la versión previa y aplica la transformación
  const aplicar = (transformar: (t: string) => string) => {
    setTextoAnterior(texto);
    setTexto(transformar(texto));
  };

  const ejecutarOperacionEspecial = () => aplicar((t) => t + t);
  const transformarMayusculas = () => aplicar((t) => t.toUpperCase());
  const transformarMinusculas = () => aplicar((t) => t.toLowerCase());
  const invertirTexto = () => aplicar((t) => t.split('').reverse().join(''));
  const limpiarTexto = () => aplicar(() => '');

  const deshacer = () => {
    setTexto(textoAnterior);
    setTextoAnterior('');
  };

  // --- Cálculos derivados (no necesitan estado) ---
  const totalCaracteres = texto.length;
  const totalPalabras = texto.split(/\s+/).filter(Boolean).length;

  const textoNormalizado = texto.replace(/\s+/g,'').toLowerCase();
  const esPalindromo =
    textoNormalizado.length > 0 &&
    textoNormalizado === textoNormalizado.split('').reverse().join('');

  return (
    <div className={`panel-contenedor ${temaClase}`}>
      <header className="cabecera-panel">
        <h2>Práctica 02.15: Lectura de Inputs y Disparo de Acciones</h2>
        <p><strong>Estudiante:</strong> {nombreAlumno}</p>
      </header>

      <MostrarInputDGA valorTexto={texto} onCambiarTexto={setTexto} />

      <OperarBotonesDGA
        textoActual={texto}
        puedeDeshacer={textoAnterior !== ''}
        onConvertirMayusculas={transformarMayusculas}
        onConvertirMinusculas={transformarMinusculas}
        onInvertirTexto={invertirTexto}
        onEjecutarEspecial={ejecutarOperacionEspecial}
        onLimpiar={limpiarTexto}
        onDeshacer={deshacer}
        etiquetaEspecial={etiquetaEspecial}
      />

      <div className="card-visor">
        <small style={{ color: '#94a3b8' }}>Estado Actual del Texto:</small>
        <p className="texto-resultado">
          {texto.trim().length > 0 ? texto : '(Esperando entrada de texto...)'}
        </p>
      </div>

      <div className="barra-info">
        <span>Caracteres: {totalCaracteres}</span>
        <span>Palabras: {totalPalabras}</span>
      </div>

      {esPalindromo && <p className="mensaje-palindromo">¡Es un palíndromo!</p>}
    </div>
  );
}

export default PanelAccionesDGA;