const nodemailer = require("nodemailer");


const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "EMAIL@gmail.com",       
    pass: "_MOT_DE_PASSE_APP",      
  },
});

const mailOptions = {
  from: "EMAIL@gmail.com",         
  to: "DESTINATAIRE@gmail.com",        
  subject: "Test Node.js - Nodemailer",
  text: "Bonjour ! Ceci est un email envoyé depuis Node.js avec Nodemailer.",
};

transporter.sendMail(mailOptions, (err, info) => {
  if (err) {
    console.error("Erreur lors de l'envoi :", err);
    return;
  }
  console.log("Email envoyé avec succès :", info.response);
});
