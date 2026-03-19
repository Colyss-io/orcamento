import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { formatCurrency, formatDate, parseCurrency, getSubtotal, getTotal } from './formatters';

export async function generatePDF(quote) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 20;

  // ── BACKGROUND ──────────────────────────────────────────────────────────────
  doc.setFillColor(254, 252, 248); // cream-50
  doc.rect(0, 0, pageW, pageH, 'F');

  // ── HEADER BLOCK ────────────────────────────────────────────────────────────
  doc.setFillColor(26, 22, 18); // ink-900
  doc.roundedRect(margin, 14, pageW - margin * 2, 36, 3, 3, 'F');

  // Logo / Brand
  doc.setTextColor(253, 248, 238); // cream-100
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('ORVETA', margin + 8, 29);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(168, 155, 145); // ink-300
  doc.text('GERADOR DE ORÇAMENTOS', margin + 8, 36);

  // Quote number + date (right side)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(253, 248, 238);
  const qNum = quote.quoteNumber || 'ORV-0000';
  doc.text(qNum, pageW - margin - 8, 28, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(168, 155, 145);
  const dateStr = formatDate(new Date(quote.date || Date.now()));
  doc.text(dateStr, pageW - margin - 8, 35, { align: 'right' });

  // Accent line
  doc.setFillColor(201, 96, 32); // copper-500
  doc.rect(margin, 50, pageW - margin * 2, 1.5, 'F');

  // ── CLIENT SECTION ───────────────────────────────────────────────────────────
  let y = 62;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(107, 94, 82); // ink-500
  doc.text('DADOS DO CLIENTE', margin, y);

  y += 7;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(26, 22, 18);
  doc.text(quote.clientName || 'Cliente', margin, y);

  y += 5;
  if (quote.clientPhone) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(107, 94, 82);
    doc.text(`Tel: ${quote.clientPhone}`, margin, y);
    y += 5;
  }

  if (quote.description) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(63, 54, 45); // ink-700
    const lines = doc.splitTextToSize(quote.description, pageW - margin * 2);
    doc.text(lines, margin, y);
    y += lines.length * 4.5;
  }

  y += 6;

  // ── SERVICES TABLE ──────────────────────────────────────────────────────────
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(107, 94, 82);
  doc.text('SERVIÇOS', margin, y);
  y += 4;

  const tableRows = quote.services.map(s => [
    s.name || '—',
    String(parseFloat(s.quantity) || 0),
    formatCurrency(parseCurrency(s.unitPrice)),
    formatCurrency(getSubtotal(s)),
  ]);

  autoTable(doc, {
    startY: y,
    head: [['Serviço / Descrição', 'Qtd.', 'Valor Unit.', 'Subtotal']],
    body: tableRows,
    margin: { left: margin, right: margin },
    styles: {
      font: 'helvetica',
      fontSize: 9,
      cellPadding: { top: 4, bottom: 4, left: 5, right: 5 },
      lineColor: [212, 203, 197],
      lineWidth: 0.3,
      textColor: [26, 22, 18],
      fillColor: [254, 252, 248],
    },
    headStyles: {
      fillColor: [45, 38, 32], // ink-800
      textColor: [253, 248, 238],
      fontSize: 7.5,
      fontStyle: 'bold',
      halign: 'left',
    },
    columnStyles: {
      0: { cellWidth: 'auto' },
      1: { halign: 'center', cellWidth: 18 },
      2: { halign: 'right', cellWidth: 32 },
      3: { halign: 'right', cellWidth: 32 },
    },
    alternateRowStyles: {
      fillColor: [249, 238, 216], // cream-200 light
    },
    tableLineColor: [212, 203, 197],
    tableLineWidth: 0.3,
  });

  const finalY = doc.lastAutoTable.finalY + 8;

  // ── TOTAL BOX ────────────────────────────────────────────────────────────────
  const totalBoxW = 80;
  const totalBoxX = pageW - margin - totalBoxW;

  doc.setFillColor(26, 22, 18);
  doc.roundedRect(totalBoxX, finalY, totalBoxW, 18, 2, 2, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(168, 155, 145);
  doc.text('TOTAL GERAL', totalBoxX + 6, finalY + 7);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(253, 248, 238);
  const totalStr = formatCurrency(getTotal(quote.services));
  doc.text(totalStr, pageW - margin - 6, finalY + 13, { align: 'right' });

  // ── FOOTER ───────────────────────────────────────────────────────────────────
  const footerY = pageH - 18;

  doc.setFillColor(26, 22, 18);
  doc.rect(0, footerY, pageW, 18, 'F');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(107, 94, 82);
  doc.text('Gerado por Orveta · Obrigado pela preferência', margin, footerY + 7);

  doc.setTextColor(168, 155, 145);
  doc.text('orveta.app', pageW - margin, footerY + 7, { align: 'right' });

  // Copper accent at very bottom
  doc.setFillColor(201, 96, 32);
  doc.rect(0, pageH - 3, pageW, 3, 'F');

  // ── SAVE ─────────────────────────────────────────────────────────────────────
  const filename = `${qNum}_${(quote.clientName || 'orcamento').replace(/\s+/g, '_')}.pdf`;
  doc.save(filename);
}
