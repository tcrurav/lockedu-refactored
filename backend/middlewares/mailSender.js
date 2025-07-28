const nodemailer = require('nodemailer');

const sendMail = (email, uniqueString) => {
    var Transport = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.VERIFIER_EMAIL,
            pass: process.env.VERIFIER_PASSWORD
        }
    });

    var mailOptions;
    let sender = process.env.VERIFIER_NAME || 'Verificación de cuenta de LOCKEDU';

    mailOptions = {
        from: `"${sender}" <${process.env.VERIFIER_EMAIL}>`,
        to: email,
        subject: 'Verificación de cuenta de LOCKEDU',
        html: `<p>Una cuenta fue creada en la plataforma LOCKEDU con tu correo. Para verificar tu cuenta, por favor haz clic en el siguiente enlace:</p>
               <a href="${process.env.FRONTEND_URL}/verify/${uniqueString}">Verificar cuenta</a>
               <p>Si no has solicitado una cuenta, ignora este mensaje. Te sugerimos que cambies tu contraseña después de verificar tu cuenta.</p>`
    };

    Transport.sendMail(mailOptions, function (error, response) {
        if (error) {
            console.error('Error sending email:', error);
        } else {
            console.log("Message sent:", response);
        }
    });

}

module.exports = sendMail;