import jsPDF from 'jspdf'

export const exportModuleCheatSheet = (moduleData) => {
  const doc = new jsPDF()
  let y = 14
  doc.setFontSize(16)
  doc.text(moduleData.title, 14, y)
  y += 8

  moduleData.topics.forEach((topic) => {
    if (y > 270) {
      doc.addPage()
      y = 14
    }
    doc.setFontSize(12)
    doc.text(`- ${topic.title}`, 14, y)
    y += 6
    doc.setFontSize(10)
    const remember = doc.splitTextToSize(`Remember: ${topic.remember}`, 180)
    remember.forEach((line) => {
      if (y > 280) {
        doc.addPage()
        y = 14
      }
      doc.text(line, 18, y)
      y += 5
    })
    y += 2
  })

  doc.save(`${moduleData.title.replace(/\s+/g, '_')}_CheatSheet.pdf`)
}
