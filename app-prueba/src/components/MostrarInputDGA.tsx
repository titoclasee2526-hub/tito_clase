import React from 'react';

interface MostrarInputProps {
  valorTexto: string;
  onCambiarTexto: (nuevoTexto: string) => void;
}

export function MostrarInputDGA({ valorTexto, onCambiarTexto }: MostrarInputProps) {
  const manejarEscritura = (e: React.ChangeEvent<HTMLInputElement>) => {
    onCambiarTexto(e.currentTarget.value);
  };

  return (
    <div className="card-input">
      <label htmlFor="texto" style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
        Escribe un texto o palabra:
      </label>
      <input
        id="texto"
        type="text"
        className="input-controlado"
        placeholder="Escribe aquí para modificar el estado..."
        value={valorTexto}
        onChange={manejarEscritura}
      />
    </div>
  );
}