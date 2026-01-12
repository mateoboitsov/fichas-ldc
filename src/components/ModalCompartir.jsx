import { useRef, useState, useEffect } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { X, Copy, Download, Check } from 'lucide-react'
import '../styles/ModalCompartir.css'

function ModalCompartir({ enlace, onCerrar }) {
  const qrRef = useRef(null)
  const [copiado, setCopiado] = useState(false)

  const copiarEnlace = () => {
    navigator.clipboard.writeText(enlace).then(() => {
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    }).catch(() => {
      // Fallback
      const textArea = document.createElement('textarea')
      textArea.value = enlace
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    })
  }

  useEffect(() => {
    // Copiar automáticamente al abrir el modal
    copiarEnlace()
  }, [enlace])

  const descargarQR = () => {
    const container = qrRef.current
    if (!container) return

    const svg = container.querySelector('svg')
    if (!svg) return

    const svgData = new XMLSerializer().serializeToString(svg)
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    const img = new Image()
    
    img.onload = () => {
      canvas.width = img.width
      canvas.height = img.height
      ctx.drawImage(img, 0, 0)
      
      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = 'codigo-qr-ficha.png'
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        URL.revokeObjectURL(url)
      })
    }
    
    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)))
  }

  return (
    <div className="modal-overlay" onClick={onCerrar}>
      <div className="modal-compartir" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-titulo">Compartir ficha</h2>
          <button className="modal-cerrar" onClick={onCerrar} aria-label="Cerrar">
            <X size={20} />
          </button>
        </div>
        
        <div className="modal-contenido">
          <div className="modal-qr" ref={qrRef}>
            <QRCodeSVG
              value={enlace}
              size={200}
              level="H"
              includeMargin={true}
            />
          </div>
          
          <div className="modal-enlace">
            <label className="modal-label">Enlace para compartir</label>
            <div className="modal-input-group">
              <input
                type="text"
                className="modal-input"
                value={enlace}
                readOnly
              />
              <button
                className="btn-copiar"
                onClick={copiarEnlace}
                title="Copiar enlace"
              >
                {copiado ? (
                  <>
                    <Check size={18} />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy size={18} />
                    <span>Copiar</span>
                  </>
                )}
              </button>
            </div>
          </div>
          
          <button
            className="btn-descargar-qr"
            onClick={descargarQR}
          >
            <Download size={18} style={{ marginRight: '0.5rem' }} />
            Descargar código QR
          </button>
        </div>
      </div>
    </div>
  )
}

export default ModalCompartir
