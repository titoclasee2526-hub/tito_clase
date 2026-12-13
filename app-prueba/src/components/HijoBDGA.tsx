import { useState } from 'react';
import type { UsuarioRegistro } from './HijoADGA';

interface HijoBProps {
  usuarios: UsuarioRegistro[];
  onEliminarUsuario: (id: number) => void;
  onToggleActivo: (id: number) => void;
}

export  function HijoBDGA({ usuarios, onEliminarUsuario, onToggleActivo }: HijoBProps) {
  // Ampliación: texto de búsqueda (estado local, solo afecta a la vista)
  const [busqueda, setBusqueda] = useState<string>('');

  const usuariosFiltrados = usuarios.filter((u) =>
    u.nombre.toLowerCase().includes(busqueda.trim().toLowerCase())
  );

  return (
    <div className="card-hijo-b">
      <h3>🖥️ Componente HijoB (Visualizador)</h3>
      <p><small>Recibe el estado global actualizado desde el Padre.</small></p>

      <input
        type="text"
        className="form-input"
        placeholder="🔍 Buscar por nombre..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.currentTarget.value)}
      />

      {usuarios.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#94a3b8', marginTop: '20px' }}>
          (No hay registros almacenados en el estado del Padre)
        </p>
      ) : usuariosFiltrados.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#94a3b8', marginTop: '20px' }}>
          (Ningún registro coincide con la búsqueda)
        </p>
      ) : (
        <div className="lista-registros">
          {usuariosFiltrados.map((u) => (
            <div key={u.id} className="item-registro">
              <div>
                <strong>{u.nombre}</strong>
                <div style={{ marginTop: '2px' }}>
                  <span className="badge-rol">{u.rol}</span>{' '}
                  <span className={u.activo ? 'badge-activo' : 'badge-inactivo'}>
                    {u.activo ? '● Activo' : '○ Inactivo'}
                  </span>
                </div>
              </div>

              <div className="acciones-registro">
                <label title="Cambiar activo/inactivo">
                  <input
                    type="checkbox"
                    checked={u.activo}
                    onChange={() => onToggleActivo(u.id)}
                  />
                </label>
                <button
                  className="btn-eliminar"
                  title="Eliminar registro"
                  onClick={() => onEliminarUsuario(u.id)}
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}