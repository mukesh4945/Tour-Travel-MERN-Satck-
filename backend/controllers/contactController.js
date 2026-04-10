const Contact = require('../models/Contact');
const sendEmail = require('../utils/sendEmail');

exports.createContact = async (req, res) => {
  try {
    const { name, email, message, phone } = req.body;

    // 🔴 Validation
    if (!name || !email || !message || !phone) {
      return res.status(400).json({
        success: false,
        message: "All fields are required!"
      });
    }

    // ✅ Save to MongoDB
    const newContact = new Contact({ name, email, message, phone });
    const savedContact = await newContact.save();

    // ===========================
    // 📧 OWNER EMAIL (STYLISH)
    // ===========================
    await sendEmail({
      to: process.env.MAIL_USER,
      subject: "📩 New Contact Message",
      html: `
      <div style="font-family:'Segoe UI',sans-serif;background:#f4f6f8;padding:30px;">
        
        <div style="max-width:600px;margin:auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 10px 25px rgba(0,0,0,0.1);">
          
          <!-- HEADER -->
          <div style="background:linear-gradient(135deg,#ff7a18,#ffb347);padding:25px;text-align:center;color:white;">
            <h1>📩 New Message</h1>
            <p>Customer Inquiry Received</p>
          </div>

          <!-- BODY -->
          <div style="padding:25px;">
            
            <h3 style="color:#333;">Customer Details</h3>

            <table style="width:100%;">
              <tr><td><b>Name:</b></td><td>${name}</td></tr>
              <tr><td><b>Email:</b></td><td>${email}</td></tr>
              <tr><td><b>Phone:</b></td><td>${phone}</td></tr>
            </table>

            <div style="margin-top:20px;padding:15px;background:#fff4e6;border-left:4px solid #ff7a18;border-radius:6px;">
              <p style="margin:0;"><b>Message:</b></p>
              <p>${message}</p>
            </div>

            <div style="margin-top:20px;text-align:center;">
              <a href="tel:${phone}" 
                 style="background:#ff7a18;color:white;padding:10px 20px;border-radius:5px;text-decoration:none;">
                 📞 Call Customer
              </a>
            </div>

          </div>

          <!-- FOOTER -->
          <div style="background:#f4f4f4;text-align:center;padding:10px;font-size:12px;color:#666;">
            © 2026 Tour Travel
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
      subject: "✅ Message Received",
      html: `
      <div style="font-family:sans-serif;padding:20px;">
        <h2>Hi ${name},</h2>
        <p>Thanks for contacting us 🙌</p>

        <p>We have received your message and our team will contact you soon.</p>

        <div style="margin-top:15px;padding:10px;background:#f4f6f8;border-radius:5px;">
          <p><b>Your Message:</b></p>
          <p>${message}</p>
        </div>

        <br/>
        <p>Have a great day ✈️</p>
      </div>
      `
    });

    // ✅ Response
    res.status(201).json({
      success: true,
      message: "Message sent & Email delivered ✅",
      data: savedContact
    });

  } catch (error) {
    console.log("CONTACT EMAIL ERROR:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};