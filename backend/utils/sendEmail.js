const nodemailer = require("nodemailer");



const sendEmail = async (options) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });

  const mailOptions = {
    from: `Tour Travel <${process.env.MAIL_USER}>`,
    to: options.to,
    subject: options.subject,
    html: options.html,
    attachments: options.attachments || [], // ✅ important
  };

  await transporter.sendMail(mailOptions);
};

module.exports = sendEmail;
