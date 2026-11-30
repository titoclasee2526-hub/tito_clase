import React from 'react';
import './UserCard.css'; // Debes crear este archivo con estilos básicos


// TODO: Tarea 1 - Define y exporta la interfaz UserCardPropsDGA
// Debe incluir JSDoc documentando cada propiedad.
export interface UserCardPropsDGA {
  /** Nombre del usuario que se mostrará en la tarjeta. */
  /**
   * @default "Daniel Gonzalez Alonso 4638S"
   * @param nombre Nombre del usuario que se mostrará en la tarjeta.
   */
    nombre: string;
    /** Rol del usuario'. */
    /**
     * @param rol 
     */
    rol: string;
    /**
     * @default false
     */
    activo?: boolean; // poner valor por defecto false
    /** Callback que se ejecuta al hacer clic en la tarjeta. */
    /**
     * 
     * @returns 
     */
    onCardClick?: () => void;
}

export const UserCardDGA = ({ nombre = "Daniel Gonzalez Alonso 4638S", rol = "estudiante", activo = false, onCardClick }: UserCardPropsDGA) => {
  return (
    <article className={`user-card ${rol === 'active' ? 'active' : 'inactive'}`} onClick={onCardClick}>
      <h3>{nombre}</h3>
      <p>Rol: {rol}</p>
      <p>Activo: {activo ? 'Sí' : 'No'}</p>
      <button 
      //El css no funciona del todo bien al darle al boton no cambia el estilo 
      // pero si aplican otros efectos como scale
      className={`card card-${!activo}`}
      onClick={() => {
        onCardClick?.();
      }}>
        Contactar
      </button>
    </article>
  );
};

