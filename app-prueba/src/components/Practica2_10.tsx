import React, { useState } from 'react'

function Practica2_10() {

    const [texto, setTexto] = useState<string>('');
    const [nombre, setNombre] = useState<string>('');

    const manejarCambio = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTexto(e.target.value);
    };


    return (
        <>

            <label>Escribe tu nombre:</label>
            <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} />
            
            <button onClick={() => setNombre('')}>Limpiar</button>
            <p>Hola, <strong>{nombre || 'invitado'}</strong></p>
        </>

    )
}

export default Practica2_10