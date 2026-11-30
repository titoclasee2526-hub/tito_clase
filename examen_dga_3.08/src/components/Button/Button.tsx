import './Button.css';

/**
 * Botón genérico y aislado con variantes visuales.
 *
 * @example
 * <Button label="Guardar" variant="primary" onAction={(tipo, hora) => console.log(tipo, hora)} />
 */
export interface ButtonProps {
  /** Texto que se muestra dentro del botón. */
  label: string;
  /**
   * Variante visual del botón.
   * @default 'primary'
   */
  variant?: 'primary' | 'secondary' | 'danger';
  /**
   * Deshabilita el botón e impide la interacción.
   * @default false
   */
  disabled?: boolean;
  /**
   * Callback que se ejecuta al hacer clic.
   * @param actionType Variante del botón que emitió la acción.
   * @param timeStamp Marca de tiempo (ms) del momento del clic.
   */
  onAction: (actionType: string, timeStamp: number) => void;
}


export const Button = ({ label, variant = 'primary', disabled = false, onAction, }: ButtonProps) => {
  return (
    <button
      className={`btn btn-${variant}`}
      disabled={disabled}
      onClick={() => onAction(variant, Date.now())}
    >
      {label}
    </button>
  );
};
