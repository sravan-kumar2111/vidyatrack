const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: process.env.SMTP_PORT || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const sendOtpEmail = async (email, otp, schoolName) => {
  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || '"School Admin" <noreply@school.com>',
      to: email,
      subject: `Your OTP for ${schoolName}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>OTP Verification</h2>
          <p>Your OTP code is:</p>
          <h1 style="background: #f0f0f0; padding: 15px; text-align: center; letter-spacing: 5px;">${otp}</h1>
          <p>This OTP will expire in 5 minutes.</p>
          <p>School: ${schoolName}</p>
        </div>
      `,
    });
    return true;
  } catch (error) {
    console.error("Email send error:", error.message);
    return false;
  }
};

const sendOtpSms = async (phone, otp) => {
  console.log(`[SMS] Sending OTP ${otp} to ${phone}`);
  return true;
};

module.exports = { sendOtpEmail, sendOtpSms };