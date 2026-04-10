const PDFDocument = require("pdfkit");

const generateReceipt = (booking) => {
  return new Promise((resolve) => {
    const doc = new PDFDocument({ 
      margin: 50,
      size: 'A4'
    });
    
    let buffers = [];
    doc.on("data", (chunk) => buffers.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(buffers)));

    // Colors
    const primary = "#2563eb";      // Nice blue
    const darkGray = "#1f2937";
    const lightGray = "#6b7280";
    const accent = "#10b981";

    // ================= HEADER =================
    doc
      .fillColor(primary)
      .fontSize(28)
      .font("Helvetica-Bold")
      .text("TOUR TRAVEL", { align: "center" });

    doc
      .fillColor(darkGray)
      .fontSize(16)
      .text("Booking Confirmation & Receipt", { align: "center" });

    doc.moveDown(0.5);
    doc
      .fillColor(lightGray)
      .fontSize(10)
      .text("www.tourtravel.com | +91 98765 43210", { align: "center" });

    doc.moveDown(2);

    // ================= BOOKING ID & DATE =================
    const bookingId = `BK-${Date.now().toString().slice(-8)}`;

    doc
      .fontSize(11)
      .fillColor(darkGray)
      .text(`Booking ID: ${bookingId}`, 50)
      .text(`Date: ${new Date().toLocaleDateString('en-IN', { 
        day: '2-digit', 
        month: 'long', 
        year: 'numeric' 
      })}`, 50);

    doc.moveDown(2);

    // ================= CUSTOMER DETAILS =================
    doc
      .fontSize(12)
      .fillColor(darkGray)
      .font("Helvetica-Bold")
      .text("Customer Details");

    doc.moveDown(0.5);

    const customerInfo = [
      [`Name`, booking.name],
      [`Email`, booking.email],
      [`Phone`, booking.phone],
      [`Travel Date`, booking.travelDate],
      [`No. of Travelers`, booking.travelers],
      [`Payment Method`, booking.paymentMethod || "UPI"],
    ];

    customerInfo.forEach(([label, value]) => {
      doc
        .font("Helvetica")
        .fontSize(11)
        .fillColor(darkGray)
        .text(label + ": ", 50, doc.y, { continued: true })
        .fillColor("#000")
        .text(value || "N/A");
    });

    doc.moveDown(3);

    // ================= PAYMENT SUMMARY TABLE =================
    doc
      .fontSize(13)
      .font("Helvetica-Bold")
      .fillColor(darkGray)
      .text("Payment Summary");

    doc.moveDown(0.8);

    const tableTop = doc.y;
    const col1 = 50;
    const col2 = 300;

    // Table Header
    doc
      .rect(col1, tableTop, 500, 28)
      .fill(primary);

    doc
      .fillColor("#ffffff")
      .fontSize(12)
      .text("Description", col1 + 15, tableTop + 8)
      .text("Details", col2 + 15, tableTop + 8);

    // Table Rows
    let y = tableTop + 28;
    const rows = [
      ["Trip Name", "Manali Trip (5 Days / 4 Nights)"],
      ["Travel Date", booking.travelDate],
      ["Number of Travelers", `${booking.travelers} Person${booking.travelers > 1 ? 's' : ''}`],
      ["Payment Method", booking.paymentMethod || "UPI"],
    ];

    rows.forEach((row, i) => {
      doc
        .rect(col1, y, 500, 30)
        .fill(i % 2 === 0 ? "#f8fafc" : "#ffffff");

      doc
        .fillColor(darkGray)
        .fontSize(11)
        .text(row[0], col1 + 15, y + 9)
        .text(row[1], col2 + 15, y + 9);

      y += 30;
    });

    // ================= TOTAL AMOUNT BOX =================
    const totalY = y + 20;

    doc
      .rect(col2 - 20, totalY, 270, 80)
      .fill("#f0f9ff");

    doc
      .fillColor(darkGray)
      .fontSize(12)
      .text("Total Amount Paid", col2 + 10, totalY + 15);

    doc
      .fillColor(accent)
      .fontSize(26)
      .font("Helvetica-Bold")
      .text(`₹${booking.totalAmount.toLocaleString('en-IN')}`, col2 + 10, totalY + 38);

    doc
      .fillColor(lightGray)
      .fontSize(10)
      .text("Paid via " + (booking.paymentMethod || "UPI"), col2 + 10, totalY + 62);

    // ================= FOOTER =================
    doc.moveDown(6);

    doc
      .fillColor(lightGray)
      .fontSize(10)
      .text("Thank you for booking with us!", { align: "center" });

    doc
      .moveDown(0.3)
      .text("We hope you have an amazing journey ✈️", { align: "center" });

    doc
      .moveDown(1)
      .fontSize(9)
      .text("This is a computer generated receipt. No signature required.", { 
        align: "center" 
      });

    doc.end();
  });
};

module.exports = generateReceipt;