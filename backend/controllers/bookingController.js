const Booking = require('../models/Booking');
const sendEmail = require('../utils/sendEmail');
const generateReceipt = require('../utils/generateReceipt');


// ==============================
// ✅ CREATE BOOKING
// ==============================
exports.createBooking = async (req, res) => {
  try {
    const { name, email, phone, travelDate, travelers, totalAmount, paymentMethod, place } = req.body;

    // 🔴 Validation
    if (!name || !email || !phone || !travelDate || !totalAmount) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be filled!"
      });
    }

    // ✅ Save to MongoDB
    const newBooking = new Booking({
      name,
      email,
      phone,
      travelDate,
      travelers,
      totalAmount,
      paymentMethod,
      place   // ✅ ADDED
    });

    const savedBooking = await newBooking.save();

    // ✅ Generate PDF
    const pdfBuffer = await generateReceipt(savedBooking);

    // ===========================
    // 📧 USER EMAIL WITH PDF
    // ===========================
    await sendEmail({
      to: email,
      subject: "🎟️ Booking Receipt",
      html: `
        <h2>Hi ${name},</h2>
        <p>Your booking is confirmed ✅</p>
        <p><b>Place:</b> ${place}</p>
        <p><b>Amount:</b> ₹${totalAmount}</p>
      `,
      attachments: [
        {
          filename: "receipt.pdf",
          content: pdfBuffer,
        },
      ],
    });

    // ===========================
    // 📧 OWNER EMAIL (STYLISH)
    // ===========================
    await sendEmail({
      to: process.env.MAIL_USER,
      subject: "🧾 New Booking Received",
      html: `
      <div style="font-family: 'Segoe UI', sans-serif; background:#eef2f7; padding:30px;">
        
        <div style="max-width:600px; margin:auto; background:#fff; border-radius:12px; overflow:hidden; box-shadow:0 10px 25px rgba(0,0,0,0.1);">
          
          <div style="background:linear-gradient(135deg,#4facfe,#00f2fe); padding:25px; text-align:center; color:white;">
            <h1>✈️ Tour Booking</h1>
            <p>New Booking Received</p>
          </div>

          <div style="padding:25px;">
            
            <h3 style="color:#333;">Customer Details</h3>

            <table style="width:100%;">
              <tr><td><b>Name:</b></td><td>${name}</td></tr>
              <tr><td><b>Email:</b></td><td>${email}</td></tr>
              <tr><td><b>Phone:</b></td><td>${phone}</td></tr>
              <tr><td><b>Place:</b></td><td>${place}</td></tr>
              <tr><td><b>Travel Date:</b></td><td>${travelDate}</td></tr>
              <tr><td><b>Travelers:</b></td><td>${travelers}</td></tr>
              <tr><td><b>Payment:</b></td><td>${paymentMethod}</td></tr>
            </table>

            <div style="margin-top:20px; background:#f1f5ff; padding:15px; border-radius:8px; text-align:center;">
              <h2>Total Amount</h2>
              <h1 style="color:#4facfe;">₹${totalAmount}</h1>
            </div>

          </div>

        </div>
      </div>
      `
    });

    // ===========================
    // 📧 USER EMAIL (CONFIRMATION)
    // ===========================
    await sendEmail({
      to: email,
      subject: "🎉 Booking Confirmed",
      html: `
      <div style="font-family:sans-serif; padding:20px;">
        <h2>Hi ${name},</h2>
        <p>Your booking is confirmed ✅</p>

        <p><b>Place:</b> ${place}</p>
        <p><b>Date:</b> ${travelDate}</p>
        <p><b>Travelers:</b> ${travelers}</p>
        <p><b>Amount:</b> ₹${totalAmount}</p>

        <br/>
        <p>We will contact you soon ✈️</p>
      </div>
      `
    });

    // 🔥🔥🔥 MAIN FIX (PDF SEND)
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=booking.pdf");

    return res.send(pdfBuffer);   // ✅ VERY IMPORTANT LINE

  } catch (error) {
    console.log("BOOKING EMAIL ERROR:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// ==============================
// ✅ GET ALL BOOKINGS
// ==============================
exports.getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: bookings
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};