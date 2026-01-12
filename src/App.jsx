import { useState } from 'react'
import { HashRouter, Routes, Route, useNavigate } from 'react-router-dom'
import ListaFichas from './components/ListaFichas'
import FichaConstruccion from './components/FichaConstruccion'
import VistaFicha from './components/VistaFicha'
import './App.css'

function AppContent() {
  const navigate = useNavigate()
  const [fichaEditando, setFichaEditando] = useState(null)
  const [key, setKey] = useState(0)

  const irAFormulario = (ficha = null) => {
    setFichaEditando(ficha)
    navigate('/nueva')
  }

  const irALista = () => {
    setFichaEditando(null)
    navigate('/')
    setKey(prev => prev + 1)
  }

  return (
    <div className="app">
      <Routes>
        <Route 
          path="/" 
          element={
            <ListaFichas 
              key={key}
              onAgregarNueva={() => irAFormulario()} 
              onEditar={irAFormulario} 
            />
          } 
        />
        <Route 
          path="/nueva" 
          element={
            <FichaConstruccion 
              fichaEditando={fichaEditando}
              onGuardar={irALista}
              onCancelar={irALista}
            />
          } 
        />
        <Route 
          path="/ficha/:id" 
          element={<VistaFicha />} 
        />
      </Routes>
    </div>
  )
}

function App() {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  )
}

export default App
