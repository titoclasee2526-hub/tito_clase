import React, { useState } from 'react'

function Practica2_11() {

    const [contador, setContador] = useState(0);

    function aumentar(){
        setContador(contador+1)
    }
     function restablecer(){
        setContador(0)
    }
     function disminuir(){
        setContador(contador-1)
    }

    return (
        <>
            <div>
            <h2>1. Contador Interactiva</h2>
            <button type='button' onClick={disminuir}>Disminuir(-1)</button>
            <button type='button' onClick={restablecer}>Restablecer(0)</button>
            <button type='button' onClick={aumentar}>Aumentar(+1)</button>
            <p>Contador</p>
            </div>

            <div>

            </div>

        </>
    )
}

export default Practica2_11