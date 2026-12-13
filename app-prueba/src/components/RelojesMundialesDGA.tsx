import { useState, useEffect } from 'react';
import './RelojesMundialesDGA.css';

interface CiudadReloj {
  id: string;
  ciudad: string;
  zonaHoraria: string;
  esPrincipal: boolean;
}

export function RelojesMundialesDGA() {
  const nombreAlumno: string = "Daniel Gonzalez Alonso";

  const [fechaActual, setFechaActual] = useState<Date>(new Date());
  const [esFormato24h, setEsFormato24h] = useState<boolean>(true);

  // Inicial D (A-F): Tokio | tema-tokio
  const ciudadDestacadaId: string = "TOK";
  const temaClase: string = 'tema-tokio';

  // El array pasa a ser estado para poder añadir ciudades
  const [ciudades, setCiudades] = useState<CiudadReloj[]>([
    { id: 'MAD', ciudad: 'Madrid (Local)', zonaHoraria: 'Europe/Madrid', esPrincipal: ciudadDestacadaId === 'MAD' },
    { id: 'TOK', ciudad: 'Tokio', zonaHoraria: 'Asia/Tokyo', esPrincipal: ciudadDestacadaId === 'TOK' },
    { id: 'NYC', ciudad: 'Nueva York', zonaHoraria: 'America/New_York', esPrincipal: ciudadDestacadaId === 'NYC' },
    { id: 'LON', ciudad: 'Londres', zonaHoraria: 'Europe/London', esPrincipal: ciudadDestacadaId === 'LON' },
  ]);

  // Campos del formulario
  const [nuevaCiudad, setNuevaCiudad] = useState<string>('');
  const [nuevaZona, setNuevaZona] = useState<string>('');
  const [error, setError] = useState<string>('');

  // Temporizador con función de limpieza
  useEffect(() => {
    const intervalo = setInterval(() => {
      setFechaActual(new Date());
    }, 1000);

    return () => {
      clearInterval(intervalo);
    };
  }, []);

  // Hora formateada (12h / 24h)
  const obtenerHoraZona = (timeZone: string): string => {
    return fechaActual.toLocaleTimeString('es-ES', {
      timeZone: timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: !esFormato24h,
    });
  };

  // Hora numérica (0-23) de la zona
  const obtenerHoraNumerica = (timeZone: string): number => {
    const hora = fechaActual.toLocaleTimeString('en-GB', {
      timeZone: timeZone,
      hour: 'numeric',
      hourCycle: 'h23',
    });
    return parseInt(hora, 10) % 24;
  };

  // Día: 06:00 - 19:59 | Noche: 20:00 - 05:59
  const esDeDia = (timeZone: string): boolean => {
    const h = obtenerHoraNumerica(timeZone);
    return h >= 6 && h <= 19;
  };

  const zonaValida = (zona: string): boolean => {
    try {
      new Intl.DateTimeFormat('es-ES', { timeZone: zona });
      return true;
    } catch {
      return false;
    }
  };

  const handleAgregarCiudad = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validación
    const nombre = nuevaCiudad.trim();
    const zona = nuevaZona.trim();

    if (!nombre || !zona) {
      setError('Debes indicar el nombre de la ciudad y su zona horaria.');
      return;
    }
    if (!zonaValida(zona)) {
      setError('Zona horaria IANA no válida (ej: America/Argentina/Buenos_Aires).');
      return;
    }

    // ID: 3 primeras letras del nombre en mayúsculas
    const id = nombre.slice(0, 3).toUpperCase();
    if (ciudades.some((c) => c.id === id)) {
      setError(`Ya existe una ciudad con el ID ${id}.`);
      return;
    }

    const ciudadNueva: CiudadReloj = {
      id,
      ciudad: nombre,
      zonaHoraria: zona,
      esPrincipal: false,
    };

    // Actualización inmutable
    setCiudades([...ciudades, ciudadNueva]);

    // Reseteo
    setNuevaCiudad('');
    setNuevaZona('');
    setError('');
  };

  return (
    <div className={`relojes-contenedor ${temaClase}`}>
      <header className="cabecera-relojes">
        <h2>Práctica 02.17: Temporizadores y Efectos (useEffect)</h2>
        <p><strong>Estudiante:</strong> {nombreAlumno}</p>
      </header>

      {/* Panel superior con conmutador 12h/24h */}
      <div className="panel-estado-tiempo">
        <div>
          <span className="indicador-pulso"></span>
          <strong>Sincronización en tiempo real activa</strong>
        </div>
        <button className="btn-formato" onClick={() => setEsFormato24h(!esFormato24h)}>
          Formato: {esFormato24h ? '24 h' : '12 h (AM/PM)'}
        </button>
      </div>

      {/* Formulario de nueva ciudad */}
      <form className="form-ciudad" onSubmit={handleAgregarCiudad}>
        <input
          type="text"
          placeholder="Nombre (ej: Buenos Aires)"
          value={nuevaCiudad}
          onChange={(e) => setNuevaCiudad(e.currentTarget.value)}
        />
        <input
          type="text"
          placeholder="Zona IANA (ej: America/Argentina/Buenos_Aires)"
          value={nuevaZona}
          onChange={(e) => setNuevaZona(e.currentTarget.value)}
        />
        <button type="submit">Añadir Ciudad</button>
        {error && <p className="error-form">{error}</p>}
      </form>

      {/* Grilla */}
      <div className="grilla-relojes">
        {ciudades.map((item) => (
          <article
            key={item.id}
            className={`tarjeta-reloj ${item.esPrincipal ? 'destacada' : ''}`}
          >
            <div className="nombre-ciudad">{item.ciudad}</div>
            <div className="zona-horaria">{item.zonaHoraria}</div>
            <div className="visor-hora">{obtenerHoraZona(item.zonaHoraria)}</div>
            <div className="distintivo">
              {esDeDia(item.zonaHoraria) ? (
                <span className="badge-dia">☀️ Día</span>
              ) : (
                <span className="badge-noche">🌙 Noche</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default RelojesMundialesDGA;