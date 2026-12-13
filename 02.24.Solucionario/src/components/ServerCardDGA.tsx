// ============================================================
// SERVERCARDDGA.TSX
// Práctica 04.02 -> estructura semántica (article, header, h3, section)
//                   y subcomponente ServerMetrics
// Práctica 04.03 -> props, interfaz ServerData, interpolación {},
//                   class binding y renderizado condicional con &&
// Práctica 04.04 -> useState, async/await, try/catch/finally, feedback
//                   visual (loading / success / error)
// Práctica 04.05 -> el estado de los datos vive en App (lifting state up);
//                   la tarjeta avisa al padre con onChangeStatus y onDelete
// ============================================================
import "./ServerCard.css";
import ServerMetrics from "./ServerMetrics";
import { useState } from "react";

// [04.03] "Contrato" de los datos: describe la forma exacta del objeto
// que recibe la tarjeta. TypeScript avisa si falta o sobra un campo.
export interface ServerData {
  id: string;
  nombre: string;
  estado: 'online' | 'offline' | 'maintenance'; // unión de literales: solo 3 valores válidos
  metrics: {
    cpu: string;
    ram: number;
    almacenamiento: string;
  };
  requiresUpdate: boolean;
  alertMessage?: string; // el "?" lo hace opcional
}

// [04.03 + 04.05] Props del componente.
// serverData = datos a pintar (04.03)
// onChangeStatus / onDelete = funciones que vienen del padre (04.05).
// Son "callbacks": la hija no modifica nada, solo AVISA al padre.
interface ServerCardDGAProps {
  serverData: ServerData;
  onChangeStatus: (id: string, nuevoEstado: ServerData['estado']) => void;
  onDelete: (id: string) => void;
}

export default function ServerCardDGA({ serverData, onChangeStatus, onDelete }: ServerCardDGAProps) {

  // [04.04] Estados LOCALES, solo de interfaz (no son datos del servidor).
  // Cada setX provoca que React vuelva a pintar el componente.
  const [isUpdating, setIsUpdating] = useState(false); // true mientras dura la "petición"
  const [hasError, setHasError] = useState(false);     // true si la petición falla
  const [isSuccess, setIsSuccess] = useState(false);   // true si la petición sale bien

  // CORREGIDO: antes había un useState(serverData) que copiaba la prop.
  // Esa copia no se leía nunca (la tarjeta pintaba serverData) y además
  // rompía el principio de 04.05: los datos viven SOLO en App.

  // ------------------------------------------------------------
  // [04.04] FUNCIÓN IMPORTANTE: handleUpdate
  // Simula una llamada a un servidor con 3 resultados posibles:
  //   cargando -> éxito  |  cargando -> error
  // ------------------------------------------------------------
  const handleUpdate = async () => {
    // 1) Antes de empezar: activar "cargando" y limpiar resultados anteriores
    setIsUpdating(true);
    setHasError(false);
    setIsSuccess(false);

    try {
      // 2) await detiene la función 2 s SIN bloquear la página.
      //    new Promise + setTimeout simula la latencia de red.
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // 3) Fallo aleatorio (50 %): throw salta directamente al catch
      if (Math.random() < 0.5) {
        throw new Error("Error al actualizar el servidor");
      }

      // 4) Éxito: [04.05] se avisa al PADRE para que cambie el array maestro.
      //    El padre actualiza estado y requiresUpdate (ver App.tsx).
      onChangeStatus(serverData.id, 'online');
      setIsSuccess(true);
    } catch {
      // CORREGIDO: "catch (error)" sin usar da error en tsc / npm run build
      setHasError(true);
    } finally {
      // 5) finally se ejecuta SIEMPRE (éxito o error): apaga el "cargando"
      setIsUpdating(false);
    }
  };

  return (
    // [04.02] <article> en vez de <div>: contenedor semántico principal
    <article className="card-container">
      <header className="card-header-box">
        {/* [04.03] Interpolación: {} inyecta el valor de la prop */}
        <h3 className="title-text">{serverData.nombre}</h3>
        <div className="status-container">
          {/* [04.03] Class binding: template literal que concatena la clase
              dinámica (online / offline / maintenance) para cambiar el color */}
          <span className={`status-text ${serverData.estado}`}>
            {serverData.estado.toUpperCase()}
          </span>
        </div>
      </header>

      {/* [04.02] section de métricas + [04.02 ampliación] subcomponente reutilizado.
          Los datos llegan por props (label y value) */}
      <section className="metrics-row">
        <ServerMetrics key="CPU" label="CPU" value={`${serverData.metrics.cpu}%`} />
        <ServerMetrics key="RAM" label="RAM" value={`${serverData.metrics.ram} GB`} />
        <ServerMetrics key="Almacenamiento SSD" label="Almacenamiento SSD" value={serverData.metrics.almacenamiento} />
      </section>

      {/* [04.03] Renderizado condicional con &&:
          si no hay alertMessage, el <p> NO existe en el DOM */}
      {serverData.alertMessage && (
        <p className="alert-message">{serverData.alertMessage}</p>
      )}

      {/* [04.03 + 04.04] Botón solo si requiere actualización.
          onClick = evento; disabled evita el doble clic;
          el ternario cambia el texto según el estado de carga.
          CORREGIDO: había DOS botones (uno con estado==='online' y otro con
          requiresUpdate), así que salían duplicados. Se deja uno. */}
      {serverData.requiresUpdate && (
        <button
          className="btn-warning"
          onClick={handleUpdate}
          disabled={isUpdating}
        >
          {isUpdating ? "Actualizando Sistema..." : "Actualizacion Pendiente"}
        </button>
      )}

      {/* [04.04 ampliación] Feedback con ternario encadenado:
          error -> mensaje rojo | éxito -> mensaje verde | nada -> null */}
      {hasError ? (
        <p className="mensaje-error">Error al comunicar con el servidor</p>
      ) : isSuccess ? (
        <p className="mensaje-confirmacion">Actualizacion completada con exito</p>
      ) : null}

      {/* [04.05 ampliación] Eliminar: la tarjeta NO borra nada;
          llama a onDelete(id) y el padre filtra su array */}
      {onDelete && (
        <button
          className="btn-eliminar"
          type="button"
          onClick={() => onDelete(serverData.id)}
        >
          Eliminar Servidor
        </button>
      )}
    </article>
  );
}