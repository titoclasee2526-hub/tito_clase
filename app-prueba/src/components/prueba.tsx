import React, { useState } from 'react'

type Props = {}

const IntroducirInformacion = (props: Props) => {
    const [inputNombre, setInputNombre] = useState("")
  return (
    <div style={
        {
            background: "lightgray"
        }
    } >
        
        <h3>
            IntroducirInformacion
        </h3>

        <input 
            type="text" 
            name="ponernombre" 
            id="ponernombre" 
            onChange={(evt)=> setInputNombre( evt.currentTarget.value) }
            value={inputNombre}
        />

        salida:
        <p>
            {inputNombre}
        </p>
        
    </div>
  )
}

export default IntroducirInformacion