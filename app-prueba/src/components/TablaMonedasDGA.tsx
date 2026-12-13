import { useState } from 'react'
import './TablaMonedasDGA.css';

interface Moneda{
  id: string;
  nombre: string;
  simbolo:string;
  tasaCambio: number;
  tendencia: 'alza' | 'baja'
}
type FiltroTendencia = 'alza' | 'baja' | 'todas';

export function TablaMonedasDGA() {
  const nombreAlumno: string = "Daniel Gonzalez Alonso"
  const [montoBase, setmontoBase] = useState<number>(100)

    /* === CONFIGURACIÓN PERSONALIZADA SEGÚN TU INICIAL ===
     Si tu nombre empieza por:
     - A-F: Moneda Base = EUR (€) | temaClase = 'tema-verde'
     - G-M: Moneda Base = USD (\$) | temaClase = 'tema-azul'
     - N-Z: Moneda Base = GBP (£) | temaClase = 'tema-violeta'
  */
  const monedaBase: string = "EUR (€)";
  const temaClase: string = "tema-rojo";

  // Array de objetos de prueba
  const[monedas,setMonedas] = useState <Moneda[]> ([
    { id: 'USD', nombre: 'Dólar Estadounidense', simbolo: '\$', tasaCambio: 1.08, tendencia: 'alza' },
    { id: 'GBP', nombre: 'Libra Esterlina', simbolo: '£', tasaCambio: 0.85, tendencia: 'baja' },
    { id: 'JPY', nombre: 'Yen Japonés', simbolo: '¥', tasaCambio: 162.40, tendencia: 'alza' },
    { id: 'CHF', nombre: 'Franco Suizo', simbolo: 'CHF', tasaCambio: 0.96, tendencia: 'baja' },
    { id: 'CAD', nombre: 'Dólar Canadiense', simbolo: 'C\$', tasaCambio: 1.47, tendencia: 'alza' },
  ]);
  const [filtroTendencia, setfiltroTendencia] = useState<FiltroTendencia>('todas')

  const eliminarMoneda = (id:string) =>{
    setMonedas(monedas.filter((moneda)=> moneda.id !== id))

  }

  // Campos formulario
  const [nuevoId, setNuevoId] = useState<string>('');
  const [nuevoNombre, setNuevoNombre] = useState<string>('');
  const [nuevoSimbolo, setNuevoSimbolo] = useState<string>('');
  const [nuevaTasa, setNuevaTasa] = useState<string>('');
  const [nuevaTendencia, setNuevaTendencia] = useState<'alza' | 'baja'>('alza');
  const [error, setError] = useState<string>('');

  const agregarMonedas = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Detenemos la recarga

    // Validación de los campos
    const id = nuevoId.trim().toUpperCase();
    const tasa = Number(nuevaTasa);

    if (!id || !nuevoNombre.trim() || !nuevoSimbolo.trim() || !nuevaTasa) {
      setError('Todos los campos son obligatorios.');
      return;
    }
    if (isNaN(tasa) || tasa <= 0) {
      setError('La tasa de cambio debe ser un número mayor que 0.');
      return;
    }
    if (monedas.some((m) => m.id === id)) {
      setError(`Ya existe una divisa con el código ${id}.`);
      return;
    }

    const nuevaMoneda: Moneda = {
      id,
      nombre: nuevoNombre.trim(),
      simbolo: nuevoSimbolo.trim(),
      tasaCambio: tasa,
      tendencia: nuevaTendencia,
    };

    // Actualización inmutable del array
    setMonedas([...monedas, nuevaMoneda]);

    // Reseteo del formulario
    setNuevoId('');
    setNuevoNombre('');
    setNuevoSimbolo('');
    setNuevaTasa('');
    setNuevaTendencia('alza');
    setError('');
  };

  return (
     <div className={`tabla-contenedor ${temaClase}`}>
      <header className="cabecera-tabla">
        <h2>Práctica 02.14: Renderizado de Listas y Clave Única</h2>
        <p><strong>Estudiante:</strong> {nombreAlumno}</p>
      </header>


      {/* Panel de entrada de datos */}
      <div className="panel-conversor">
        <label htmlFor="monto">Importe Base ({monedaBase}):</label>
        <input
          id="monto"
          type="number"
          min="1"
          value={montoBase}
          onChange={(e) => setmontoBase(Number(e.currentTarget.value) || 0)}
        />
      </div>
     <form className="panel-conversor" onSubmit={agregarMonedas} style={{ flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Código (EUR)"
          value={nuevoId}
          onChange={(e) => setNuevoId(e.currentTarget.value)}
          style={{ textAlign: 'left' }}
        />
        <input
          type="text"
          placeholder="Nombre"
          value={nuevoNombre}
          onChange={(e) => setNuevoNombre(e.currentTarget.value)}
          style={{ textAlign: 'left' }}
        />
        <input
          type="text"
          placeholder="Símbolo"
          value={nuevoSimbolo}
          onChange={(e) => setNuevoSimbolo(e.currentTarget.value)}
          style={{ textAlign: 'left' }}
        />
        <input
          type="number"
          step="any"
          placeholder="Tasa"
          value={nuevaTasa}
          onChange={(e) => setNuevaTasa(e.currentTarget.value)}
        />
        <select
          value={nuevaTendencia}
          onChange={(e) => setNuevaTendencia(e.currentTarget.value as 'alza' | 'baja')}
        >
          <option value="alza">Alza</option>
          <option value="baja">Baja</option>
        </select>
        <button type="submit">Añadir Divisa</button>
        {error && <p style={{ color: '#b91c1c', width: '100%', textAlign: 'center' }}>{error}</p>}
      </form>



      {/* Tabla con renderizado dinámico mediante .map() */}
      <table className="tabla-cotizaciones">
        <thead>
          <tr>
            <th>Código / ID</th>
            <th>Divisa</th>
            <th>Tasa (1 {monedaBase})</th>
            <th>Conversión Total</th>
            <th>Tendencia</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {/* 3. Mapeo de la colección de objetos. Se utiliza el atributo obligatorio key={moneda.id} */}
          {monedas.map((moneda) => {
            // Cálculo dinámico del total convertido
          const mostrar =
              filtroTendencia === 'todas' ||
              (filtroTendencia === 'alza' && moneda.tendencia === 'alza') ||
              (filtroTendencia === 'baja' && moneda.tendencia === 'baja');

            if (!mostrar) return null;

            const totalConvertido = (montoBase * moneda.tasaCambio).toFixed(2);


            return (
              <tr key={moneda.id}>
                <td><strong>{moneda.id}</strong></td>
                <td>{moneda.nombre}</td>
                <td>1 = {moneda.tasaCambio} {moneda.simbolo}</td>
                <td><strong>{totalConvertido} {moneda.simbolo}</strong></td>
                <td>
                  <span
                    className={`badge-tendencia ${
                      moneda.tendencia === 'alza' ? 'tendencia-subida' : 'tendencia-bajada'
                    }`}
                    
                  >
                    {moneda.tendencia === 'alza' ? '▲ Alza' : '▼ Baja'}
                  </span>
                </td>
                <td>
                  <button onClick={() => eliminarMoneda(moneda.id)}>Eliminar</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>

  );
}
export default TablaMonedasDGA