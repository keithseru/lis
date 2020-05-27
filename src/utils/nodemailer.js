import nodemailer from 'nodemailer';

import config from '../config'

export const sendEmail = async (from, to, subject, html) => {
    const transporter = nodemailer.createTransport({
        host: config.mailHost,
        port: config.mailPort,
        secure: true,
        auth: {
            user: config.mailUser,
            pass: config.mailPassword,
        },
    });

    const mailOptions = {
        from,
        to,
        subject,
        html
    };

    const mail = await transporter.sendMail(mailOptions);

    return mail;
}