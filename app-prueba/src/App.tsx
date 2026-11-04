import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import PerfilEstudianteDGA from './PerfilEstudianteDGA'
import { FichaDesarrollador } from './components/FichaDesarrolador'
import {TarjetaAlumnoDGA} from './components/TarjetaAlumnoDGA';
import FichaModuloDGA from './components/FichaModuloDGA'
import { SelectTemaDGA } from './components/SelectTemaDGA'

function App() {
  const [count, setCount] = useState(0)

  return (
    
     <main style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>

      <PerfilEstudianteDGA/>
      <h1>Equipo de Desarrollo de Software</h1>
      <hr />

     {/* Instancia 1: Enviando todos los datos completos */}
      <FichaDesarrollador
        nombre="Carlos Mendoza"
        especialidad="Frontend React"
        aniosExperiencia={5}
        proyectoActual="Portal Bancario"
        proyectosCompletados={12}
      />


      {/* Instancia 2: Omitiendo props opcionales para probar los valores por defecto */}
      <FichaDesarrollador
        nombre="Elena Beltrán"
        especialidad="Backend Node.js"
        aniosExperiencia={1}
      />


      {/* Instancia 3: Pasando proyectosCompletados como 0 explícito */}
      <FichaDesarrollador
        nombre="David Soto"
        especialidad="Fullstack Junior"
        aniosExperiencia={0}
        proyectosCompletados={0}
      />
        <TarjetaAlumnoDGA
        nombreCompleto="Daniel Gonzalez Alonso"
        dniNumero={1234}
        moduloFavorito="Ninguno"
        horasEstudioDiarias={5}
        />
        
         <FichaModuloDGA
        nombreAlumno='Daniel Gonzalez Alonso'
        nombreModulo='PGV'
        horasTotales={100}
        horasFaltadas={10}
        notaParcial={9}
         />
          <SelectTemaDGA/>
          </main>
         
         
  );
}


export default App
