import { useState } from 'react';
import './GeneradorDeNumerosDGA.css'; // Sustituye LGD por tus iniciales


export default function GeneradorDeNumerosDGA() {
  const nombreAlumno: string = "Daniel Gonzalez Alonso"; // Tu nombre real


  // 1. Estado para almacenar el array acumulativo de números (inicia como array vacío)
  const [numeros, setNumeros] = useState<number[]>([]);

  
  /* === CONFIGURACIÓN PERSONALIZADA SEGÚN TU INICIAL ===
     Si tu nombre empieza por:
     - A-F: Rango de 1 a 50  | temaClase = 'tema-rojo'
     - G-M: Rango de 1 a 100 | temaClase = 'tema-azul'
     - N-Z: Rango de 1 a 200 | temaClase = 'tema-verde'
  */
  const minimo: number = 1;
  const maximo: number = 50;
  const temaClase: string = 'tema-rojo';


  // 2. Función para generar un nuevo número y añadirlo al estado respetando la INMUTABILIDAD
  const generarNuevoNumero = () => {
    // Cálculo de número aleatorio en el rango [minimo, maximo]
    const aleatorio = Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;


    /* ⚠️ ERROR COMÚN (MUTACIÓN DIRECTA):
       numeros.push(aleatorio); -> ¡NO HACER! React no detectará la recarga.


       ✅ FORMA CORRECTA (INMUTABILIDAD CON SPREAD OPERATOR):
       Creamos un nuevo array copiando los elementos anteriores y añadiendo el nuevo.
    */
    setNumeros([...numeros, aleatorio]);
  };


  // 3. Función para reiniciar/limpiar el estado acumulado
  const limpiarHistorial = () => {
    setNumeros([]);
  };



  return (
    <div className={`generador-contenedor ${temaClase}`}>
      <header className="cabecera-generador">
        <h2>Práctica 03.02: Estado Acumulativo e Inmutabilidad</h2>
        <p><strong>Estudiante:</strong> {nombreAlumno}</p>
        <p><small>Rango de generación asignado: [{minimo} - {maximo}]</small></p>
      </header>


      {/* Botonera de control */}
      <div className="panel-acciones">
        <button className="btn-generar" onClick={generarNuevoNumero}>
          🎲 Generar Número
        </button>
        <button className="btn-limpiar" onClick={limpiarHistorial}>
          🗑️ Limpiar Historial
        </button>
      </div>


      {/* Área de Visualización con Renderizado Condicional y .map() */}
      <div className="contenedor-historial">
        <h3>Historial de Números Generados ({numeros.length})</h3>
        {/* 4. Condición: Si el array está vacío, muestra un mensaje descriptivo */}
        {numeros.length === 0 ? (
          <p className="texto-vacio">El historial está vacío. Haz clic en "Generar Número" para comenzar.</p>
        ) : (
          /* 5. Mapeo del array para renderizar cada número con su key única */
          <div className="rejilla-numeros">
            {numeros.map((num, index) => (
              <span key={index} className="ficha-numero">
                {num}
              </span>
            ))}
          </div>

        )}
        <div><p>Media aritmética: {numeros.length > 0 ? (numeros.reduce((a, b) => a + b,0) / numeros.length).toFixed(2) : 0}</p>
          <p>Valor máximo: {numeros.length > 0 ? Math.max(...numeros) : 0}</p>
          <p>Valor mínimo: {numeros.length > 0 ? Math.min(...numeros) : 0}</p></div>
          <p> Numeros Pares: {numeros.filter((num) => num % 2 === 0 ).length} </p>
          <p>Numeros Impares: {numeros.filter((num) => num % 2 != 0).length} </p>
          
      </div>
    </div>
  );
}


