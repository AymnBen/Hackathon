const nodemailer = require('nodemailer');
const crypto = require('crypto');

const generateResetToken = () => {
  return crypto.randomBytes(20).toString('hex');
};
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'test@gmail.com',
    pass: '123',
  },
});

const sendResetEmail = (email, resetToken) => {
  const mailOptions = {
    from: 'votre_email@gmail.com',
    to: email,
    subject: 'Réinitialisation de mot de passe',
    html: `<p>Cliquez sur ce lien pour réinitialiser votre mot de passe : <a href="http://votre_domaine/reset-password/${resetToken}">Réinitialiser mot de passe</a></p>`,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.log(error);
    } else {
      console.log('Email sent: ' + info.response);
    }
  });
};