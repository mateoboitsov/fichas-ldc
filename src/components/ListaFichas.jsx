import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Share2, FileText, Edit, Trash2, ClipboardList, ArrowRight } from 'lucide-react'
import { generarPDF } from '../utils/pdfGenerator'
import ModalCompartir from './ModalCompartir'
import '../styles/ListaFichas.css'

function ListaFichas({ onAgregarNueva, onEditar }) {
  const navigate = useNavigate()
  const [fichas, setFichas] = useState([])
  const [modalCompartir, setModalCompartir] = useState({ abierto: false, enlace: '' })

  useEffect(() => {
    cargarFichas()
  }, [])

  const cargarFichas = () => {
    const fichasGuardadas = localStorage.getItem('fichas-construccion')
    if (fichasGuardadas) {
      setFichas(JSON.parse(fichasGuardadas))
    }
  }

  const eliminarFicha = (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta ficha?')) {
      const nuevasFichas = fichas.filter(f => f.id !== id)
      setFichas(nuevasFichas)
      localStorage.setItem('fichas-construccion', JSON.stringify(nuevasFichas))
    }
  }

  const obtenerProgreso = (ficha) => {
    const totalItems = [
      ...ficha.epis,
      ...ficha.materiales,
      ...ficha.herramientas,
      ...ficha.pasos
    ].length
    
    if (totalItems === 0) return 0
    
    const completados = [
      ...ficha.epis,
      ...ficha.materiales,
      ...ficha.herramientas,
      ...ficha.pasos
    ].filter(item => item.completado).length
    
    return Math.round((completados / totalItems) * 100)
  }

  const compartirEnlace = (ficha) => {
    const enlace = `${window.location.origin}${window.location.pathname}#/ficha/${ficha.id}`
    setModalCompartir({ abierto: true, enlace })
  }

  const generarPDFFicha = async (ficha) => {
    // Navegar a la vista de la ficha para generar el PDF desde ahí
    navigate(`/ficha/${ficha.id}?pdf=true`)
  }

  const crearFichaEjemplo = () => {
    const fichaEjemplo = {
      id: Date.now(),
      titulo: 'Construcción de Muro de Contención',
      responsable: 'María González',
      voluntarios: [
        { id: 1, nombre: 'Juan Pérez' },
        { id: 2, nombre: 'María García' },
        { id: 3, nombre: 'Carlos López' },
        { id: 4, nombre: 'Ana Martínez' },
        { id: 5, nombre: 'Luis Rodríguez' },
        { id: 6, nombre: 'Sofía Fernández' },
        { id: 7, nombre: 'Diego Sánchez' },
        { id: 8, nombre: 'Laura Gómez' }
      ],
      tiempo: '2 días',
      epis: [
        { id: 1, nombre: 'Casco de seguridad', completado: true },
        { id: 2, nombre: 'Guantes de trabajo', completado: true },
        { id: 3, nombre: 'Gafas de protección', completado: false },
        { id: 4, nombre: 'Botas de seguridad', completado: true },
        { id: 5, nombre: 'Chaleco reflectante', completado: false }
      ],
      materiales: [
        { id: 1, nombre: 'Bloques de hormigón (200 unidades)', completado: true },
        { id: 2, nombre: 'Cemento (10 sacos)', completado: true },
        { id: 3, nombre: 'Arena (5 m³)', completado: false },
        { id: 4, nombre: 'Gravilla (3 m³)', completado: false },
        { id: 5, nombre: 'Varillas de acero (50 unidades)', completado: false },
        { id: 6, nombre: 'Alambre de amarre', completado: false }
      ],
      herramientas: [
        { id: 1, nombre: 'Nivel de burbuja', completado: true },
        { id: 2, nombre: 'Cincel y martillo', completado: true },
        { id: 3, nombre: 'Carretilla', completado: true },
        { id: 4, nombre: 'Pala', completado: true },
        { id: 5, nombre: 'Cubo para mezcla', completado: false },
        { id: 6, nombre: 'Cordel de albañil', completado: true }
      ],
      pasos: [
        { id: 1, descripcion: 'Marcar y nivelar el terreno donde se construirá el muro', completado: true },
        { id: 2, descripcion: 'Excavar la zanja de cimentación (50cm de profundidad)', completado: true },
        { id: 3, descripcion: 'Colocar y nivelar la primera hilada de bloques', completado: false },
        { id: 4, descripcion: 'Preparar la mezcla de cemento (1:3:3 - cemento:arena:gravilla)', completado: false },
        { id: 5, descripcion: 'Colocar los bloques con mortero, verificando nivel y plomada', completado: false },
        { id: 6, descripcion: 'Insertar varillas de acero en los bloques cada 60cm', completado: false },
        { id: 7, descripcion: 'Rellenar los huecos de los bloques con concreto', completado: false },
        { id: 8, descripcion: 'Aplicar acabado final y limpiar el área de trabajo', completado: false }
      ]
    }

    const fichasGuardadas = localStorage.getItem('fichas-construccion')
    let fichas = fichasGuardadas ? JSON.parse(fichasGuardadas) : []
    fichas.push(fichaEjemplo)
    localStorage.setItem('fichas-construccion', JSON.stringify(fichas))
    setFichas(fichas)
  }

  return (
    <div className="lista-fichas">
      <div className="lista-header">
        <h1 className="lista-titulo">Fichas de Construcción</h1>
        <div className="lista-header-botones">
          <button 
            className="btn-ejemplo-header"
            onClick={crearFichaEjemplo}
            title="Crear ficha de ejemplo"
          >
            <ClipboardList size={18} style={{ marginRight: '0.5rem' }} />
            Ejemplo
          </button>
          <button 
            className="btn-nueva-ficha"
            onClick={onAgregarNueva}
          >
            + Nueva Ficha
          </button>
        </div>
      </div>

      {fichas.length === 0 ? (
        <div className="lista-vacia">
          <p>No hay fichas guardadas</p>
          <div className="lista-vacia-botones">
            <button 
              className="btn-nueva-ficha"
              onClick={onAgregarNueva}
            >
              Crear primera ficha
            </button>
            <button 
              className="btn-ejemplo"
              onClick={crearFichaEjemplo}
            >
              Crear ficha de ejemplo
            </button>
          </div>
        </div>
      ) : (
        <div className="fichas-grid">
          {fichas.map((ficha) => {
            const progreso = obtenerProgreso(ficha)
            return (
              <div key={ficha.id} className="ficha-card">
                <div className="ficha-card-header">
                  <h2 className="ficha-card-titulo">
                    {ficha.titulo || 'Sin título'}
                  </h2>
                  <div className="ficha-card-acciones">
                    <button
                      className="btn-compartir-card"
                      onClick={() => compartirEnlace(ficha)}
                      aria-label="Compartir ficha"
                      title="Compartir enlace"
                    >
                      <Share2 size={18} />
                    </button>
                    <button
                      className="btn-pdf-card"
                      onClick={() => generarPDFFicha(ficha)}
                      aria-label="Generar PDF"
                      title="Generar PDF"
                    >
                      <FileText size={18} />
                    </button>
                    <button
                      className="btn-editar"
                      onClick={() => onEditar(ficha)}
                      aria-label="Editar ficha"
                      title="Editar"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      className="btn-eliminar-card"
                      onClick={() => eliminarFicha(ficha.id)}
                      aria-label="Eliminar ficha"
                      title="Eliminar"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                
                <div className="ficha-card-info">
                  {ficha.responsable && (
                    <div className="ficha-card-item">
                      <span className="ficha-card-label">Responsable:</span>
                      <span>{ficha.responsable}</span>
                    </div>
                  )}
                  {((Array.isArray(ficha.voluntarios) && ficha.voluntarios.length > 0) || ficha.tiempo) && (
                    <div className="ficha-card-item">
                      <span className="ficha-card-label">Voluntarios | Tiempo:</span>
                      <span>
                        {Array.isArray(ficha.voluntarios) && ficha.voluntarios.length > 0 
                          ? `${ficha.voluntarios.length} voluntario${ficha.voluntarios.length > 1 ? 's' : ''}` 
                          : '-'} | {ficha.tiempo || '-'}
                      </span>
                    </div>
                  )}
                </div>

                <div className="ficha-card-progreso">
                  <div className="progreso-bar">
                    <div 
                      className="progreso-fill"
                      style={{ width: `${progreso}%` }}
                    ></div>
                  </div>
                  <span className="progreso-texto">{progreso}% completado</span>
                </div>
                <button
                  className="btn-ver-ficha"
                  onClick={() => navigate(`/ficha/${ficha.id}`)}
                >
                  Ver ficha completa <ArrowRight size={16} style={{ display: 'inline', verticalAlign: 'middle' }} />
                </button>
              </div>
            )
          })}
        </div>
      )}

      {modalCompartir.abierto && (
        <ModalCompartir
          enlace={modalCompartir.enlace}
          onCerrar={() => setModalCompartir({ abierto: false, enlace: '' })}
        />
      )}
    </div>
  )
}

export default ListaFichas
