import React, { useState } from 'react'



export interface FichaModuloDGAProps {
  nombreAlumno: string;
  nombreModulo: string;
  horasTotales: number;
  horasFaltadas?: number | null;
  notaParcial: number | undefined;
}

export function FichaModuloDGA({
  nombreAlumno,
  nombreModulo,
  horasTotales,
  horasFaltadas,
  notaParcial,
}: FichaModuloDGAProps) {
  const faltasReales = horasFaltadas ?? 0;
  const notaActual = notaParcial ?? 5;

  const porcentajeAsistencia = (horasTotales - faltasReales) / horasTotales * 100
  const derechoAEvaluacion: boolean = porcentajeAsistencia >= 80;
  const [texto, setTexto] = useState<string>('EXAMPLE');

  const manejarCambio = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTexto(e.target.value);
  };

  return <input
    type="text"
    value={texto}
    onChange={manejarCambio}
  />

  return (
    <>
      <article style={{ border: '1px solid #4A5568', padding: '15px', borderRadius: '8px', marginBottom: '10px' }}>
        <h3>Estudiante/a: {nombreAlumno}</h3>
        <p><strong>Modulo:</strong>{nombreModulo}</p>
        <p><strong>Horas lectivas :</strong> {horasTotales}h</p>
        <p><strong>Porcentaje de asistencia:</strong> {porcentajeAsistencia}</p>
        <p><strong>Nota promedio: </strong>{notaActual}</p>
        <p style={{ color: derechoAEvaluacion ? "green" : "red" }}>
          Estado: {derechoAEvaluacion ? "Apto para Evaluación Continua" : "Sin derecho a Evaluación Continua"}
        </p>

      </article>


    </>
  )
}


export default FichaModuloDGA