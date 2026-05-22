import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export async function exportToPDF() {
  const paper = document.querySelector('.tiptap-editor')
  if (!paper) return

  const pdf = new jsPDF('p', 'pt', 'a4')
  const pageWidth = pdf.internal.pageSize.getWidth()   // 595pt
  const pageHeight = pdf.internal.pageSize.getHeight()  // 842pt

  const canvas = await html2canvas(paper, {
    scale: 1.5,
    useCORS: true,
    backgroundColor: '#ffffff',
  })

  const imgWidth = pageWidth
  const imgHeight = (canvas.height * pageWidth) / canvas.width
  const totalPages = Math.ceil(imgHeight / pageHeight)

  for (let i = 0; i < totalPages; i++) {
    if (i > 0) pdf.addPage()

    // Calculate which portion of the canvas to use for this page
    const srcY = (i * pageHeight * canvas.width) / pageWidth
    const srcHeight = (pageHeight * canvas.width) / pageWidth

    // Create a temporary canvas for this page slice
    const pageCanvas = document.createElement('canvas')
    pageCanvas.width = canvas.width
    pageCanvas.height = srcHeight

    const ctx = pageCanvas.getContext('2d')
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, pageCanvas.width, pageCanvas.height)
    ctx.drawImage(canvas, 0, srcY, canvas.width, srcHeight, 0, 0, canvas.width, srcHeight)

    const pageImg = pageCanvas.toDataURL('image/jpeg', 0.92)
    pdf.addImage(pageImg, 'JPEG', 0, 0, pageWidth, pageHeight)
  }

  pdf.save('article.pdf')
}
