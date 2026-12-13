import { useState } from 'react';
import './ContadorTablaDGA2.css'; // Sustituye LGD por tus iniciales



export function ContadorTablaDGA2() {
  const nombreAlumno: string = "Daniel Gonzalez Alonso"; // Tu nombre real
  const [contadorBotones, setcontadorBotones] = useState(0);

  
  function incrementarBotones() {
    
    let contador = contadorBotones + 1;
    setcontadorBotones(contador);
  }


  // 1. Estado para el Contador Libre (Inicia en 0)
  const [contador, setContador] = useState<number>(0);


  // 2. Estado para la Tabla del 2 (Multiplicador del 1 en adelante)
  const [multiplicador, setMultiplicador] = useState<number>(1);

  
  /* === CONFIGURACIÓN PERSONALIZADA SEGÚN TU INICIAL ===
     Si tu nombre empieza por:
     - A-F: limiteMaximo = 10, temaClase = 'tema-verde'
     - G-M: limiteMaximo = 12, temaClase = 'tema-azul'
     - N-Z: limiteMaximo = 15, temaClase = 'tema-violeta'
  */
  const limiteMaximo: number = 10;
  const temaClase: string = 'tema-verde';
  
  const [ocultarResultado, setOcultarResultado] = useState<boolean>(false);
  // Manejadores para la Tabla del 2
  const avanzarTabla = () => {
    if (multiplicador < limiteMaximo) {
      setMultiplicador(multiplicador + 1);
    } else {
      setMultiplicador(1); // Reiniciar ciclo al superar el límite
    }
  };

  const ocultar = () => {
    setOcultarResultado(e => !e);
  };

  const retrocederTabla = () => {
    if (multiplicador > 1) {
      setMultiplicador(multiplicador - 1);
    } else {
      setMultiplicador(limiteMaximo); // Volver al máximo si baja de 1
    }
  };


  return (
    <div className="practica-contenedor">
      <header className="cabecera-practica">
        <h2>Práctica 03.01: Estado y Eventos en React</h2>
        <p><strong>Estudiante:</strong> {nombreAlumno}</p>
      </header>


      {/* --- EJERCICIO 1: CONTADOR LIBRE --- */}
      <section className="seccion-card">
        <h3>1. Contador Interactiva</h3>
        <div className="pantalla-numero">{contador}</div>
        <div className="panel-botones">
          <button className="btn-accion btn-restar" onClick={() => { setContador(contador - 1); incrementarBotones(); }}>
            Disminuir (-1)
          </button>
          <button className="btn-accion btn-reset" onClick={() => { setContador(0); incrementarBotones(); }}>
            Restablecer (0)
          </button>
          <button className="btn-accion btn-sumar" onClick={() => { setContador(contador + 1); incrementarBotones(); }}>
            Aumentar (+1)
          </button>
          <span>Contador cuantas veces se pulsa {contadorBotones}</span>
        </div>
      </section>
      <section>
        <h2>Par o Impar</h2>
        <p >{contador % 2 === 0 ? "Numero par" : "Numero Impar"}</p>
      </section>


      {/* --- EJERCICIO 2: APRENDIZAJE GUIADO "TABLA DEL 2" --- */}
      <section className="seccion-card">
        <h3>2. Aprendizaje Activo: Tabla del 2</h3>
        <p>Haz clic para avanzar en la tabla de multiplicar de forma secuencial:</p>


        <div className="visor-operacion">
          <span className="expresion-matematica">2 × {multiplicador} =</span>
          <span className={`resultado-destacado ${temaClase}`}>

            {ocultarResultado ? "?" : 2 * multiplicador}
          </span>
        </div>


        <div className="panel-botones">
          <button className="btn-accion btn-reset" onClick={retrocederTabla}>
            ⬅️ Anterior
          </button>
          <button className={`btn-accion btn-siguiente ${temaClase}`} onClick={avanzarTabla}>
            Siguiente Paso ➡️
          </button>
          <button className="btn-accion btn-reset" onClick={() => setMultiplicador(1)}>
            Reiniciar Tabla
          </button>
          <button onClick={ocultar}>Ocultar resultado</button>
        </div>
        <p style={{ textAlign: 'center', marginTop: '10px' }}>
          <small>Límite configurado: 2 x {limiteMaximo}</small>
        </p>
      </section>
    </div>
  );
}
export default ContadorTablaDGA2








