import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

export const generarPDF = async (ficha, elemento) => {
  try {
    // Crear un elemento temporal para el PDF
    const elementoPDF = elemento || document.createElement('div')
    
    // Configurar opciones para html2canvas
    const canvas = await html2canvas(elementoPDF, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    })

    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF('p', 'mm', 'a4')
    
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = pdf.internal.pageSize.getHeight()
    const imgWidth = canvas.width
    const imgHeight = canvas.height
    const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight)
    const imgScaledWidth = imgWidth * ratio
    const imgScaledHeight = imgHeight * ratio
    
    // Calcular posición centrada
    const xOffset = (pdfWidth - imgScaledWidth) / 2
    const yOffset = (pdfHeight - imgScaledHeight) / 2

    pdf.addImage(imgData, 'PNG', xOffset, yOffset, imgScaledWidth, imgScaledHeight)
    
    // Si el contenido es más alto que una página, agregar páginas adicionales
    let heightLeft = imgScaledHeight
    let position = yOffset

    while (heightLeft >= pdfHeight) {
      position = heightLeft - pdfHeight + yOffset
      pdf.addPage()
      pdf.addImage(imgData, 'PNG', xOffset, position, imgScaledWidth, imgScaledHeight)
      heightLeft -= pdfHeight
    }

    const nombreArchivo = (ficha.titulo || 'ficha').replace(/[^a-z0-9]/gi, '_').toLowerCase()
    pdf.save(`${nombreArchivo}.pdf`)
  } catch (error) {
    console.error('Error al generar PDF:', error)
    alert('Error al generar el PDF. Por favor, intenta de nuevo.')
  }
}
