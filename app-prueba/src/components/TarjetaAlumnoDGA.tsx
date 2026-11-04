import React from 'react'

export interface TarjetaAlumnoDGAProps{
    nombreCompleto: string;
    dniNumero: number;
    moduloFavorito?: string;
    horasEstudioDiarias?: number | null; // Hay que crear unos valores por defecto para los que son opcionales
}




export function TarjetaAlumnoDGA({
    nombreCompleto,
    dniNumero,
    moduloFavorito,
    horasEstudioDiarias,
}:TarjetaAlumnoDGAProps) 
{

    
    const modulo = moduloFavorito ?? "No especificado"
    const horasDiarias = horasEstudioDiarias ?? 0;


 return (
    <>
      {/* Encabezado y datos principales */}
      <article style={{ border: '1px solid #4A5568', padding: '15px', borderRadius: '8px', marginBottom: '10px' }}>
        <h3>Estudiante/a: {nombreCompleto}</h3>
        <p><strong>DNI Numero 4 digitos:</strong> {dniNumero}</p>
        <p><strong>Modulo Favorito:</strong> {modulo}</p>
        
  {/* Evaluación con datos gestionados por ?? */}
        <p><strong>Horas estudios:</strong> {horasDiarias * 5}</p>
        
      </article>
    </>
  );

}
