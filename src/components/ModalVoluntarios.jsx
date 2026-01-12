import { X, Users } from 'lucide-react'
import '../styles/ModalVoluntarios.css'

function ModalVoluntarios({ voluntarios, tiempo, onCerrar }) {
  const listaVoluntarios = Array.isArray(voluntarios) ? voluntarios : []
  const tieneVoluntarios = listaVoluntarios.length > 0

  return (
    <div className="modal-overlay" onClick={onCerrar}>
      <div className="modal-voluntarios" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-titulo">Información de voluntarios</h2>
          <button className="modal-cerrar" onClick={onCerrar} aria-label="Cerrar">
            <X size={20} />
          </button>
        </div>
        
        <div className="modal-contenido">
          {tieneVoluntarios && (
            <div className="voluntarios-lista">
              <div className="voluntarios-header">
                <Users size={20} style={{ marginRight: '0.5rem' }} />
                <label className="info-label">Lista de voluntarios</label>
              </div>
              <ul className="voluntarios-list">
                {listaVoluntarios.map((voluntario, index) => (
                  <li key={voluntario.id || index} className="voluntario-item">
                    <span className="voluntario-numero">{index + 1}.</span>
                    <span className="voluntario-nombre">{voluntario.nombre}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          {!tieneVoluntarios && (
            <p className="info-vacio">No hay información de voluntarios disponible</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default ModalVoluntarios
