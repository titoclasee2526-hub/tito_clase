import './Alert.css'; // Define aquí estilos básicos para las variantes

export interface AlertProps {
  title: string;
  type: 'success' | 'warning' | 'error';
  description?: string;
  onDismiss?: () => void; // Callback opcional para manejar el cierre de la alerta

}

export const Alert = ({title, type = 'success', description,onDismiss

}: AlertProps) => {
  return (
    <div className={`alert alert-${type}`} role="alert">
      {/* Solo se renderiza si el consumidor pasó onDismiss */}
      {onDismiss && (
        <button
          type="button"
          className="alert-close"
          aria-label="Cerrar alerta"
          onClick={() => onDismiss()}
        >
          x
        </button>
      )}
      <strong>{title}</strong>
      {description && <p>{description}</p>}
    </div>
  );
}