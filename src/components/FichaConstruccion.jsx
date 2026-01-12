import { useState, useEffect } from 'react'
import { ArrowLeft } from 'lucide-react'
import '../styles/FichaConstruccion.css'

function FichaConstruccion({ fichaEditando, onGuardar, onCancelar }) {
  const [titulo, setTitulo] = useState('')
  const [responsable, setResponsable] = useState('')
  const [voluntarios, setVoluntarios] = useState([
    { id: 1, nombre: '' }
  ])
  const [tiempo, setTiempo] = useState('')
  const [epis, setEpis] = useState([
    { id: 1, nombre: '', completado: false }
  ])
  const [materiales, setMateriales] = useState([
    { id: 1, nombre: '', completado: false }
  ])
  const [herramientas, setHerramientas] = useState([
    { id: 1, nombre: '', completado: false }
  ])
  const [pasos, setPasos] = useState([
    { id: 1, descripcion: '', completado: false }
  ])

  useEffect(() => {
    if (fichaEditando) {
      setTitulo(fichaEditando.titulo || '')
      setResponsable(fichaEditando.responsable || '')
      setVoluntarios(fichaEditando.voluntarios && Array.isArray(fichaEditando.voluntarios) && fichaEditando.voluntarios.length > 0
        ? fichaEditando.voluntarios
        : [{ id: 1, nombre: '' }])
      setTiempo(fichaEditando.tiempo || '')
      setEpis(fichaEditando.epis && fichaEditando.epis.length > 0 
        ? fichaEditando.epis 
        : [{ id: 1, nombre: '', completado: false }])
      setMateriales(fichaEditando.materiales && fichaEditando.materiales.length > 0 
        ? fichaEditando.materiales 
        : [{ id: 1, nombre: '', completado: false }])
      setHerramientas(fichaEditando.herramientas && fichaEditando.herramientas.length > 0 
        ? fichaEditando.herramientas 
        : [{ id: 1, nombre: '', completado: false }])
      setPasos(fichaEditando.pasos && fichaEditando.pasos.length > 0 
        ? fichaEditando.pasos 
        : [{ id: 1, descripcion: '', completado: false }])
    } else {
      // Resetear formulario para nueva ficha
      setTitulo('')
      setResponsable('')
      setVoluntarios([{ id: 1, nombre: '' }])
      setTiempo('')
      setEpis([{ id: 1, nombre: '', completado: false }])
      setMateriales([{ id: 1, nombre: '', completado: false }])
      setHerramientas([{ id: 1, nombre: '', completado: false }])
      setPasos([{ id: 1, descripcion: '', completado: false }])
    }
  }, [fichaEditando])

  const guardarFicha = () => {
    const ficha = {
      id: fichaEditando ? fichaEditando.id : Date.now(),
      titulo,
      responsable,
      voluntarios: voluntarios.filter(v => v.nombre.trim() !== ''),
      tiempo,
      epis: epis.filter(e => e.nombre.trim() !== ''),
      materiales: materiales.filter(m => m.nombre.trim() !== ''),
      herramientas: herramientas.filter(h => h.nombre.trim() !== ''),
      pasos: pasos.filter(p => p.descripcion.trim() !== '')
    }

    // Obtener fichas existentes
    const fichasGuardadas = localStorage.getItem('fichas-construccion')
    let fichas = fichasGuardadas ? JSON.parse(fichasGuardadas) : []

    if (fichaEditando) {
      // Actualizar ficha existente
      fichas = fichas.map(f => f.id === ficha.id ? ficha : f)
    } else {
      // Agregar nueva ficha
      fichas.push(ficha)
    }

    localStorage.setItem('fichas-construccion', JSON.stringify(fichas))
    onGuardar()
  }

  const agregarEpis = () => {
    setEpis([...epis, { 
      id: Date.now(), 
      nombre: '', 
      completado: false 
    }])
  }

  const actualizarEpis = (id, nombre) => {
    setEpis(epis.map(e => 
      e.id === id ? { ...e, nombre } : e
    ))
  }

  const toggleEpis = (id) => {
    setEpis(epis.map(e => 
      e.id === id ? { ...e, completado: !e.completado } : e
    ))
  }

  const eliminarEpis = (id) => {
    if (epis.length > 1) {
      setEpis(epis.filter(e => e.id !== id))
    }
  }

  const agregarMaterial = () => {
    setMateriales([...materiales, { 
      id: Date.now(), 
      nombre: '', 
      completado: false 
    }])
  }

  const actualizarMaterial = (id, nombre) => {
    setMateriales(materiales.map(m => 
      m.id === id ? { ...m, nombre } : m
    ))
  }

  const toggleMaterial = (id) => {
    setMateriales(materiales.map(m => 
      m.id === id ? { ...m, completado: !m.completado } : m
    ))
  }

  const eliminarMaterial = (id) => {
    if (materiales.length > 1) {
      setMateriales(materiales.filter(m => m.id !== id))
    }
  }

  const agregarHerramienta = () => {
    setHerramientas([...herramientas, { 
      id: Date.now(), 
      nombre: '', 
      completado: false 
    }])
  }

  const actualizarHerramienta = (id, nombre) => {
    setHerramientas(herramientas.map(h => 
      h.id === id ? { ...h, nombre } : h
    ))
  }

  const toggleHerramienta = (id) => {
    setHerramientas(herramientas.map(h => 
      h.id === id ? { ...h, completado: !h.completado } : h
    ))
  }

  const eliminarHerramienta = (id) => {
    if (herramientas.length > 1) {
      setHerramientas(herramientas.filter(h => h.id !== id))
    }
  }

  const agregarPaso = () => {
    setPasos([...pasos, { 
      id: Date.now(), 
      descripcion: '', 
      completado: false 
    }])
  }

  const actualizarPaso = (id, descripcion) => {
    setPasos(pasos.map(p => 
      p.id === id ? { ...p, descripcion } : p
    ))
  }

  const togglePaso = (id) => {
    setPasos(pasos.map(p => 
      p.id === id ? { ...p, completado: !p.completado } : p
    ))
  }

  const eliminarPaso = (id) => {
    if (pasos.length > 1) {
      setPasos(pasos.filter(p => p.id !== id))
    }
  }

  return (
    <div className="ficha-construccion">
      <div className="ficha-header">
        <div className="ficha-header-acciones">
          <button 
            className="btn-cancelar"
            onClick={onCancelar}
          >
            <ArrowLeft size={18} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
            Volver
          </button>
          <button 
            className="btn-guardar"
            onClick={guardarFicha}
          >
            Guardar
          </button>
        </div>
        <input
          type="text"
          className="ficha-titulo"
          placeholder="Título del proyecto"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />
      </div>

      <div className="ficha-seccion">
        <h2 className="seccion-titulo">Responsable del equipo</h2>
        <input
          type="text"
          className="ficha-input-simple"
          placeholder="Nombre del responsable"
          value={responsable}
          onChange={(e) => setResponsable(e.target.value)}
        />
      </div>

      <div className="ficha-seccion">
        <h2 className="seccion-titulo">Voluntarios</h2>
        <div className="checklist">
          {voluntarios.map((voluntario, index) => (
            <div key={voluntario.id} className="checklist-item">
              <input
                type="text"
                className="checklist-input"
                placeholder={`Voluntario ${index + 1}`}
                value={voluntario.nombre}
                onChange={(e) => setVoluntarios(voluntarios.map(v => 
                  v.id === voluntario.id ? { ...v, nombre: e.target.value } : v
                ))}
              />
              {voluntarios.length > 1 && (
                <button
                  className="btn-eliminar"
                  onClick={() => setVoluntarios(voluntarios.filter(v => v.id !== voluntario.id))}
                  aria-label="Eliminar voluntario"
                >
                  ×
                </button>
              )}
            </div>
          ))}
          <button 
            className="btn-agregar-lista"
            onClick={() => setVoluntarios([...voluntarios, { id: Date.now(), nombre: '' }])}
            aria-label="Agregar voluntario"
          >
            + Agregar voluntario
          </button>
        </div>
      </div>

      <div className="ficha-seccion">
        <h2 className="seccion-titulo">Tiempo estimado</h2>
        <input
          type="time"
          className="ficha-input-tiempo"
          value={tiempo}
          onChange={(e) => setTiempo(e.target.value)}
        />
      </div>

      <div className="ficha-secciones-row">
        <div className="ficha-seccion">
          <h2 className="seccion-titulo">EPIS necesarios</h2>
          <div className="checklist">
            {epis.map((epi, index) => (
              <div key={epi.id} className="checklist-item">
                <input
                  type="checkbox"
                  id={`epi-${epi.id}`}
                  checked={epi.completado}
                  onChange={() => toggleEpis(epi.id)}
                  className="checkbox"
                />
                <input
                  type="text"
                  className="checklist-input"
                  placeholder={`EPI ${index + 1}`}
                  value={epi.nombre}
                  onChange={(e) => actualizarEpis(epi.id, e.target.value)}
                />
                {epis.length > 1 && (
                  <button
                    className="btn-eliminar"
                    onClick={() => eliminarEpis(epi.id)}
                    aria-label="Eliminar EPI"
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
            <button 
              className="btn-agregar-lista"
              onClick={agregarEpis}
              aria-label="Agregar EPI"
            >
              + Agregar EPI
            </button>
          </div>
        </div>

        <div className="ficha-seccion">
          <h2 className="seccion-titulo">Materiales necesarios</h2>
          <div className="checklist">
            {materiales.map((material, index) => (
              <div key={material.id} className="checklist-item">
                <input
                  type="checkbox"
                  id={`material-${material.id}`}
                  checked={material.completado}
                  onChange={() => toggleMaterial(material.id)}
                  className="checkbox"
                />
                <input
                  type="text"
                  className="checklist-input"
                  placeholder={`Material ${index + 1}`}
                  value={material.nombre}
                  onChange={(e) => actualizarMaterial(material.id, e.target.value)}
                />
                {materiales.length > 1 && (
                  <button
                    className="btn-eliminar"
                    onClick={() => eliminarMaterial(material.id)}
                    aria-label="Eliminar material"
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
            <button 
              className="btn-agregar-lista"
              onClick={agregarMaterial}
              aria-label="Agregar material"
            >
              + Agregar material
            </button>
          </div>
        </div>

        <div className="ficha-seccion">
          <h2 className="seccion-titulo">Herramientas necesarios</h2>
          <div className="checklist">
            {herramientas.map((herramienta, index) => (
              <div key={herramienta.id} className="checklist-item">
                <input
                  type="checkbox"
                  id={`herramienta-${herramienta.id}`}
                  checked={herramienta.completado}
                  onChange={() => toggleHerramienta(herramienta.id)}
                  className="checkbox"
                />
                <input
                  type="text"
                  className="checklist-input"
                  placeholder={`Herramienta ${index + 1}`}
                  value={herramienta.nombre}
                  onChange={(e) => actualizarHerramienta(herramienta.id, e.target.value)}
                />
                {herramientas.length > 1 && (
                  <button
                    className="btn-eliminar"
                    onClick={() => eliminarHerramienta(herramienta.id)}
                    aria-label="Eliminar herramienta"
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
            <button 
              className="btn-agregar-lista"
              onClick={agregarHerramienta}
              aria-label="Agregar herramienta"
            >
              + Agregar herramienta
            </button>
          </div>
        </div>
      </div>

      <div className="ficha-seccion">
        <h2 className="seccion-titulo">Paso a paso</h2>
        <div className="checklist">
          {pasos.map((paso, index) => (
            <div key={paso.id} className="checklist-item">
              <input
                type="checkbox"
                id={`paso-${paso.id}`}
                checked={paso.completado}
                onChange={() => togglePaso(paso.id)}
                className="checkbox"
              />
              <input
                type="text"
                className="checklist-input"
                placeholder={`Paso ${index + 1}`}
                value={paso.descripcion}
                onChange={(e) => actualizarPaso(paso.id, e.target.value)}
              />
              {pasos.length > 1 && (
                <button
                  className="btn-eliminar"
                  onClick={() => eliminarPaso(paso.id)}
                  aria-label="Eliminar paso"
                >
                  ×
                </button>
              )}
            </div>
          ))}
          <button 
            className="btn-agregar-lista"
            onClick={agregarPaso}
            aria-label="Agregar paso"
          >
            + Agregar paso
          </button>
        </div>
      </div>
    </div>
  )
}

export default FichaConstruccion
