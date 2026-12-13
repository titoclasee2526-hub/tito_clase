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
import GeneradorDeNumerosDGA from './components/GeneradorDeNumerosDGA.tsx'
import PanelAccionesDGA from './components/PanelAccionesDGA.tsx'
import RelojesMundialesDGA from './components/RelojesMundialesDGA.tsx'
import  EjStateByPropsDGA  from './components/EjStateByPropsDGA.tsx'
import GestionPersonasDGA from './components/GestionPersonasDGA.tsx'
import { CatalogoPokemonDGA } from './components/CatalogoPokemonDGA.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CatalogoPokemonDGA/>
  </StrictMode>
)
