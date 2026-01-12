import { useState, useEffect } from 'react'
import { useParams, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Share2, FileText, Check, Circle, ClipboardList, Users } from 'lucide-react'
import { generarPDF } from '../utils/pdfGenerator'
import ModalCompartir from './ModalCompartir'
import ModalVoluntarios from './ModalVoluntarios'
import '../styles/VistaFicha.css'

function VistaFicha() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [ficha, setFicha] = useState(null)
  const [modoCompartido, setModoCompartido] = useState(false)
  const [vieneDelPanel, setVieneDelPanel] = useState(false)
  const [modalCompartir, setModalCompartir] = useState({ abierto: false, enlace: '' })
  const [modalVoluntarios, setModalVoluntarios] = useState(false)

  useEffect(() => {
    // Detectar si viene del panel admin o directamente por URL
    const referrer = document.referrer
    const esShared = searchParams.get('shared') === 'true'
    const vieneDelPanelAdmin = referrer && referrer.includes(window.location.hostname) && !esShared
    
    setVieneDelPanel(vieneDelPanelAdmin)
    setModoCompartido(esShared || !vieneDelPanelAdmin)
    
    // Bloquear navegación en modo compartido
    if (esShared) {
      // Prevenir navegación hacia atrás
      window.history.pushState(null, '', window.location.href)
      
      const handlePopState = () => {
        window.history.pushState(null, '', window.location.href)
      }
      
      const handleHashChange = () => {
        const currentHash = window.location.hash
        if (!currentHash.includes(`/ficha/${id}?shared=true`)) {
          // Redirigir de vuelta a la ficha compartida
          window.location.hash = `#/ficha/${id}?shared=true`
        }
      }
      
      window.addEventListener('popstate', handlePopState)
      window.addEventListener('hashchange', handleHashChange)
      
      // Interceptar clics en enlaces
      const handleClick = (e) => {
        const target = e.target.closest('a')
        if (target && target.href) {
          const url = new URL(target.href)
          const hash = url.hash || ''
          if (!hash.includes(`/ficha/${id}?shared=true`)) {
            e.preventDefault()
            e.stopPropagation()
            return false
          }
        }
      }
      document.addEventListener('click', handleClick, true)
      
      return () => {
        window.removeEventListener('popstate', handlePopState)
        window.removeEventListener('hashchange', handleHashChange)
        document.removeEventListener('click', handleClick, true)
      }
    }
    
    cargarFicha()
  }, [id, searchParams])

  useEffect(() => {
    // Si viene el parámetro pdf=true, generar PDF automáticamente
    if (searchParams.get('pdf') === 'true' && ficha) {
      const timer = setTimeout(() => {
        generarPDFFicha()
        // Limpiar el parámetro de la URL
        navigate(`/ficha/${id}`, { replace: true })
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [ficha, searchParams, id, navigate])

  const cargarFicha = () => {
    const fichasGuardadas = localStorage.getItem('fichas-construccion')
    if (fichasGuardadas) {
      const fichas = JSON.parse(fichasGuardadas)
      const fichaEncontrada = fichas.find(f => f.id.toString() === id)
      if (fichaEncontrada) {
        setFicha(fichaEncontrada)
      }
    }
  }

  const guardarFicha = (fichaActualizada) => {
    const fichasGuardadas = localStorage.getItem('fichas-construccion')
    if (fichasGuardadas) {
      const fichas = JSON.parse(fichasGuardadas)
      const fichasActualizadas = fichas.map(f => 
        f.id.toString() === id ? fichaActualizada : f
      )
      localStorage.setItem('fichas-construccion', JSON.stringify(fichasActualizadas))
      setFicha(fichaActualizada)
    }
  }

  const toggleEpis = (index) => {
    if (!ficha) return
    const episActualizados = [...ficha.epis]
    episActualizados[index] = {
      ...episActualizados[index],
      completado: !episActualizados[index].completado
    }
    const fichaActualizada = { ...ficha, epis: episActualizados }
    guardarFicha(fichaActualizada)
  }

  const toggleMaterial = (index) => {
    if (!ficha) return
    const materialesActualizados = [...ficha.materiales]
    materialesActualizados[index] = {
      ...materialesActualizados[index],
      completado: !materialesActualizados[index].completado
    }
    const fichaActualizada = { ...ficha, materiales: materialesActualizados }
    guardarFicha(fichaActualizada)
  }

  const toggleHerramienta = (index) => {
    if (!ficha) return
    const herramientasActualizadas = [...ficha.herramientas]
    herramientasActualizadas[index] = {
      ...herramientasActualizadas[index],
      completado: !herramientasActualizadas[index].completado
    }
    const fichaActualizada = { ...ficha, herramientas: herramientasActualizadas }
    guardarFicha(fichaActualizada)
  }

  const togglePaso = (index) => {
    if (!ficha) return
    const pasosActualizados = [...ficha.pasos]
    pasosActualizados[index] = {
      ...pasosActualizados[index],
      completado: !pasosActualizados[index].completado
    }
    const fichaActualizada = { ...ficha, pasos: pasosActualizados }
    guardarFicha(fichaActualizada)
  }

  const compartirEnlace = () => {
    // Asegurar que el enlace tenga el parámetro shared=true
    const url = new URL(window.location.href)
    url.searchParams.set('shared', 'true')
    const enlace = url.toString()
    setModalCompartir({ abierto: true, enlace })
  }

  const generarPDFFicha = async () => {
    const elemento = document.getElementById('ficha-para-pdf')
    if (elemento && ficha) {
      await generarPDF(ficha, elemento)
    }
  }

  if (!ficha) {
    return (
      <div className="vista-ficha">
        <div className="vista-ficha-error">
          <p>Ficha no encontrada</p>
          {vieneDelPanel && (
            <button onClick={() => navigate('/')} className="btn-volver">
              Volver a la lista
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="vista-ficha">
      {modoCompartido && !vieneDelPanel && (
        <div className="modo-compartido-banner">
          <ClipboardList size={18} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
          <span>Vista compartida - Solo puedes ver y editar esta ficha</span>
        </div>
      )}
      <div className="vista-ficha-header">
        {vieneDelPanel && (
          <button onClick={() => navigate('/')} className="btn-volver">
            <ArrowLeft size={18} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
            Volver
          </button>
        )}
        <div className="vista-ficha-acciones">
          {vieneDelPanel && (
            <button 
              onClick={compartirEnlace}
              className="btn-compartir"
            >
              <Share2 size={18} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
              Compartir
            </button>
          )}
          <button 
            onClick={generarPDFFicha}
            className="btn-pdf"
          >
            <FileText size={18} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
            Generar PDF
          </button>
        </div>
      </div>

      <div id="ficha-para-pdf" className="ficha-construccion-vista">
        <div className="ficha-vista-header">
          <h1 className="ficha-vista-titulo">{ficha.titulo || 'Sin título'}</h1>
        </div>

        {ficha.responsable && (
          <div className="ficha-vista-seccion">
            <div className="ficha-vista-seccion-header">
              <h2 className="ficha-vista-seccion-titulo">Responsable del equipo</h2>
              {((Array.isArray(ficha.voluntarios) && ficha.voluntarios.length > 0) || ficha.tiempo) && (
                <button
                  className="btn-ver-voluntarios"
                  onClick={() => setModalVoluntarios(true)}
                >
                  <Users size={18} style={{ marginRight: '0.5rem' }} />
                  Ver voluntarios
                </button>
              )}
            </div>
            <p className="ficha-vista-texto">{ficha.responsable}</p>
          </div>
        )}

        {((Array.isArray(ficha.voluntarios) && ficha.voluntarios.length > 0) || ficha.tiempo) && (
          <div className="ficha-vista-seccion">
            <h2 className="ficha-vista-seccion-titulo">Voluntarios | Tiempo</h2>
            <p className="ficha-vista-texto">
              {Array.isArray(ficha.voluntarios) && ficha.voluntarios.length > 0 
                ? `${ficha.voluntarios.length} voluntario${ficha.voluntarios.length > 1 ? 's' : ''}` 
                : '-'} | {ficha.tiempo || '-'}
            </p>
          </div>
        )}

        <div className="ficha-vista-secciones-row">
          {ficha.epis && ficha.epis.length > 0 && (
            <div className="ficha-vista-seccion">
              <h2 className="ficha-vista-seccion-titulo">EPIS necesarios</h2>
              <ul className="ficha-vista-lista">
                {ficha.epis.map((epi, index) => (
                  <li 
                    key={index} 
                    className={`ficha-vista-item ${epi.completado ? 'completado' : ''} interactivo`}
                    onClick={() => toggleEpis(index)}
                  >
                    <span className="ficha-vista-checkbox">
                      {epi.completado ? <Check size={18} /> : <Circle size={18} />}
                    </span>
                    {epi.nombre}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {ficha.materiales && ficha.materiales.length > 0 && (
            <div className="ficha-vista-seccion">
              <h2 className="ficha-vista-seccion-titulo">Materiales necesarios</h2>
              <ul className="ficha-vista-lista">
                {ficha.materiales.map((material, index) => (
                  <li 
                    key={index} 
                    className={`ficha-vista-item ${material.completado ? 'completado' : ''} interactivo`}
                    onClick={() => toggleMaterial(index)}
                  >
                    <span className="ficha-vista-checkbox">
                      {material.completado ? <Check size={18} /> : <Circle size={18} />}
                    </span>
                    {material.nombre}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {ficha.herramientas && ficha.herramientas.length > 0 && (
            <div className="ficha-vista-seccion">
              <h2 className="ficha-vista-seccion-titulo">Herramientas necesarios</h2>
              <ul className="ficha-vista-lista">
                {ficha.herramientas.map((herramienta, index) => (
                  <li 
                    key={index} 
                    className={`ficha-vista-item ${herramienta.completado ? 'completado' : ''} interactivo`}
                    onClick={() => toggleHerramienta(index)}
                  >
                    <span className="ficha-vista-checkbox">
                      {herramienta.completado ? <Check size={18} /> : <Circle size={18} />}
                    </span>
                    {herramienta.nombre}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {ficha.pasos && ficha.pasos.length > 0 && (
          <div className="ficha-vista-seccion">
            <h2 className="ficha-vista-seccion-titulo">Paso a paso</h2>
            <ol className="ficha-vista-lista-pasos">
              {ficha.pasos.map((paso, index) => (
                <li 
                  key={index} 
                  className={`ficha-vista-item ${paso.completado ? 'completado' : ''} interactivo`}
                  onClick={() => togglePaso(index)}
                >
                  <span className="ficha-vista-checkbox">
                    {paso.completado ? <Check size={18} /> : <Circle size={18} />}
                  </span>
                  {paso.descripcion}
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>

      {modalCompartir.abierto && (
        <ModalCompartir
          enlace={modalCompartir.enlace}
          onCerrar={() => setModalCompartir({ abierto: false, enlace: '' })}
        />
      )}

      {modalVoluntarios && ficha && (
        <ModalVoluntarios
          voluntarios={ficha.voluntarios}
          tiempo={ficha.tiempo}
          onCerrar={() => setModalVoluntarios(false)}
        />
      )}
    </div>
  )
}

export default VistaFicha
