import { useState } from 'react';
import './LayoutDinamicoDGA.css';

interface ElementoItem {
  id: number;
  titulo: string;
  categoria: string;
  activo: boolean;
}

export function LayoutDinamicoDGA() {
  const nombreAlumno: string = "Daniel Gonzalez Alonso";

  // 1. Modo de vista: rejilla o lista
  const [modoVista, setModoVista] = useState<'rejilla' | 'lista'>('rejilla');

  // 2. Sidebar: la D está en A-F, así que inicia en true (colapsado)
  const [sidebarColapsado, setSidebarColapsado] = useState<boolean>(true);

  // 3. Ampliación: filtro por estado
  const [filtroActivos, setFiltroActivos] = useState<'todos' | 'activos'>('todos');

  const items: ElementoItem[] = [
    { id: 1, titulo: "Módulo Flexbox", categoria: "CSS", activo: true },
    { id: 2, titulo: "Módulo Grid", categoria: "Layout", activo: true },
    { id: 3, titulo: "Estado useState", categoria: "React", activo: false },
    { id: 4, titulo: "Clases Dinámicas", categoria: "TSX", activo: true },
  ];

  // Ampliación: cuántos elementos se muestran con el filtro actual
  const itemsVisibles = items.filter(
    (item) => filtroActivos === 'todos' || item.activo
  );

  return (
    <div className={`layout-contenedor ${sidebarColapsado ? 'sidebar-colapsado' : ''}`}>
      {/* Cabecera */}
      <header className="layout-header">
        <h2>Panel de Control - Layout Dinámico</h2>
        <span><strong>Alumno:</strong> {nombreAlumno}</span>
      </header>

      {/* Barra lateral */}
      <aside className="layout-sidebar">
        <button
          className="btn-toggle-sidebar"
          onClick={() => setSidebarColapsado(!sidebarColapsado)}
        >
          {sidebarColapsado ? '➡️' : '⬅️ Colapsar'}
        </button>
        {!sidebarColapsado && <p><small>Opciones de maquetación activas.</small></p>}
      </aside>

      {/* Ámbito principal */}
      <main className="layout-main">
        <div className="barra-herramientas">
          <button
            className={`btn-vista ${modoVista === 'rejilla' ? 'seleccionado' : ''}`}
            style={{ fontWeight: modoVista === 'rejilla' ? 'bold' : 'normal' }}
            onClick={() => setModoVista('rejilla')}
          >
            Vista Rejilla 🔲
          </button>
          <button
            className={`btn-vista ${modoVista === 'lista' ? 'seleccionado' : ''}`}
            style={{ fontWeight: modoVista === 'lista' ? 'bold' : 'normal' }}
            onClick={() => setModoVista('lista')}
          >
            Vista Lista 📄
          </button>

          {/* Ampliación: botones de filtro */}
          <button
            className={`btn-filtro ${filtroActivos === 'todos' ? 'seleccionado' : ''}`}
            onClick={() => setFiltroActivos('todos')}
          >
            Todos
          </button>
          <button
            className={`btn-filtro ${filtroActivos === 'activos' ? 'seleccionado' : ''}`}
            onClick={() => setFiltroActivos('activos')}
          >
            Solo activos
          </button>

          {/* Ampliación: contador en tiempo real */}
          <span className="contador-visibles">
            Mostrando {itemsVisibles.length} de {items.length} elementos
          </span>
        </div>

        {/* Contenedor dinámico: la clase cambia según el estado */}
        <div className={`contenedor-tarjetas vista-${modoVista}`}>
          {items.map((item) => (
            <article
              key={item.id}
              className="tarjeta-item"
              hidden={filtroActivos === 'activos' && !item.activo}
            >
              <div>
                <h4>{item.titulo}</h4>
                <p><small>Categoría: {item.categoria}</small></p>
              </div>
              <span className={`badge-estado ${item.activo ? 'badge-activo' : 'badge-pendiente'}`}>
                {item.activo ? 'Activo' : 'Pendiente'}
              </span>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
export default LayoutDinamicoDGA