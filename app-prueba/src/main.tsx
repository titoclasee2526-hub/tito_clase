import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import SelectTemaDGA from './components/SelectTemaDGA.tsx'
import Practica2_10 from './components/Practica2_10.tsx'
import { LayoutDinamicoDGA } from './components/LayoutDinamicoDGA.tsx'
import TablaMonedasDGA from './components/TablaMonedasDGA.tsx'
import ContadorTabla2DGA from './components/TablaMonedasDGA.tsx'
import ContadorTablaDGA2 from './components/ContadorTablaDGA2.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ContadorTablaDGA2/>
  </StrictMode>,
)
