const express = require("express");
const nodemailer = require("nodemailer");
require("dotenv").config();

const app = express();
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.post("/send", async (req, res) => {
  const {
    name,
    birthdate,
    study,
    programming,
    goal,
    message
  } = req.body;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER,
    subject: "New Form Submission - Dev Malak Tork",
    html: `
      <h2>📩 New Submission</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Birth Date:</strong> ${birthdate}</p>
      <p><strong>Study & Grade:</strong> ${study}</p>
      <p><strong>Programming Knowledge:</strong> ${programming}</p>
      <p><strong>Goal & Vision:</strong> ${goal}</p>
      <p><strong>Message:</strong> ${message}</p>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    res.send("✅ Data sent successfully");
  } catch (error) {
    res.send("❌ Error sending email");
  }
});

app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});
