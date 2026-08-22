const PDFDocument = require('pdfkit');

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function formatCurrency(amount) {
  return `Rs. ${Number(amount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/**
 * Streams a payslip PDF directly to the given writable stream (e.g. an
 * Express response). Resolves when the PDF has finished writing.
 */
function generatePayslipPDF({ payroll, employee, user, company }, outputStream) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 40 });
    doc.on('error', reject);
    outputStream.on('finish', resolve);
    doc.pipe(outputStream);

    // Header
    doc.fontSize(16).font('Helvetica-Bold').text(company.name || 'Company Name', { align: 'center' });
    doc.fontSize(9).font('Helvetica').text(company.address || '', { align: 'center' });
    doc.moveDown(0.5);
    doc.fontSize(12).font('Helvetica-Bold').text(
      `Payslip for ${MONTH_NAMES[payroll.month - 1]} ${payroll.year}`,
      { align: 'center' }
    );
    doc.moveDown();
    doc.moveTo(40, doc.y).lineTo(555, doc.y).stroke();
    doc.moveDown(0.5);

    // Employee details block
    const leftX = 40;
    const rightX = 300;
    const startY = doc.y;
    doc.fontSize(9).font('Helvetica-Bold').text('Employee Name:', leftX, startY);
    doc.font('Helvetica').text(user.name, leftX + 100, startY);
    doc.font('Helvetica-Bold').text('Employee Code:', rightX, startY);
    doc.font('Helvetica').text(employee.employeeCode, rightX + 100, startY);

    const row2Y = startY + 16;
    doc.font('Helvetica-Bold').text('Department:', leftX, row2Y);
    doc.font('Helvetica').text(employee.department, leftX + 100, row2Y);
    doc.font('Helvetica-Bold').text('Designation:', rightX, row2Y);
    doc.font('Helvetica').text(employee.designation, rightX + 100, row2Y);

    const row3Y = row2Y + 16;
    doc.font('Helvetica-Bold').text('PAN:', leftX, row3Y);
    doc.font('Helvetica').text(employee.statutory?.panNumber || '-', leftX + 100, row3Y);
    doc.font('Helvetica-Bold').text('UAN:', rightX, row3Y);
    doc.font('Helvetica').text(employee.statutory?.uanNumber || '-', rightX + 100, row3Y);

    const row4Y = row3Y + 16;
    doc.font('Helvetica-Bold').text('Paid Days:', leftX, row4Y);
    doc.font('Helvetica').text(`${payroll.paidDays} / ${payroll.daysInMonth}`, leftX + 100, row4Y);
    doc.font('Helvetica-Bold').text('LOP Days:', rightX, row4Y);
    doc.font('Helvetica').text(String(payroll.lopDays || 0), rightX + 100, row4Y);

    doc.y = row4Y + 24;
    doc.moveTo(40, doc.y).lineTo(555, doc.y).stroke();
    doc.moveDown(0.5);

    // Earnings & Deductions table (two columns)
    const tableTop = doc.y;
    const colWidth = 257;
    drawSectionHeader(doc, 'Earnings', leftX, tableTop, colWidth);
    drawSectionHeader(doc, 'Deductions', leftX + colWidth + 15, tableTop, colWidth);

    const earningsRows = [
      ['Basic', payroll.earnings.basic],
      ['HRA', payroll.earnings.hra],
      ['Conveyance Allowance', payroll.earnings.conveyanceAllowance],
      ['Medical Allowance', payroll.earnings.medicalAllowance],
      ['Special Allowance', payroll.earnings.specialAllowance],
      ['Other Allowances', payroll.earnings.otherAllowances],
    ];
    const deductionRows = [
      ['Provident Fund', payroll.deductions.pf],
      ['ESI', payroll.deductions.esi],
      ['Professional Tax', payroll.deductions.professionalTax],
      ['Income Tax (TDS)', payroll.deductions.tds],
      ['Other Deductions', payroll.deductions.otherDeductions],
    ];

    let rowY = tableTop + 20;
    const maxRows = Math.max(earningsRows.length, deductionRows.length);
    for (let i = 0; i < maxRows; i += 1) {
      if (earningsRows[i]) drawRow(doc, earningsRows[i], leftX, rowY, colWidth);
      if (deductionRows[i]) drawRow(doc, deductionRows[i], leftX + colWidth + 15, rowY, colWidth);
      rowY += 16;
    }

    rowY += 4;
    doc.moveTo(leftX, rowY).lineTo(leftX + colWidth, rowY).stroke();
    doc.moveTo(leftX + colWidth + 15, rowY).lineTo(leftX + 2 * colWidth + 15, rowY).stroke();
    rowY += 6;

    drawRow(doc, ['Gross Earnings', payroll.earnings.grossEarnings], leftX, rowY, colWidth, true);
    drawRow(doc, ['Total Deductions', payroll.deductions.totalDeductions], leftX + colWidth + 15, rowY, colWidth, true);

    doc.y = rowY + 30;
    doc.moveTo(40, doc.y).lineTo(555, doc.y).stroke();
    doc.moveDown(0.5);

    doc.fontSize(12).font('Helvetica-Bold').text(`Net Pay: ${formatCurrency(payroll.netPay)}`, {
      align: 'right',
    });

    doc.moveDown(2);
    doc.fontSize(8).font('Helvetica-Oblique').text(
      'This is a system-generated payslip and does not require a signature.',
      { align: 'center' }
    );

    doc.end();
  });
}

function drawSectionHeader(doc, label, x, y, width) {
  doc.rect(x, y, width, 16).fill('#eeeeee');
  doc.fillColor('black').fontSize(10).font('Helvetica-Bold').text(label, x + 4, y + 3);
}

function drawRow(doc, [label, amount], x, y, width, bold = false) {
  doc.font(bold ? 'Helvetica-Bold' : 'Helvetica').fontSize(9);
  doc.text(label, x + 4, y, { width: width - 90 });
  doc.text(formatCurrency(amount), x + width - 90, y, { width: 86, align: 'right' });
}

module.exports = { generatePayslipPDF };
