import ejs from 'ejs';
import path from 'path';

import { sendEmail } from '../utils/nodemailer';

export const sendWelcomeMail = async (user) => {
    const body = await ejs.renderFile(
        path.join(__dirname, '..', 'views', 'emails', 'welcome.ejs'),
        { name: user.name }
    );

    await sendEmail(
        'Dynamaps <info@dynamapsgeo.com>',
        user.email,
        'Welcome to Dynamaps',
        body
    );
}


export const sendPasswordRecoveryMail = async (user, host) => {
    const link = `${host}/auth/recover/${user.resetPasswordToken}`;
    const body = await ejs.renderFile(
        path.join(__dirname, '..', 'views', 'emails', 'recover.ejs'),
        { name: user.name, link }
    );

    const mail = await sendEmail(
        'Dynamaps <info@dynamapsgeo.com>',
        user.email,
        'Welcome to Dynamaps',
        body
    );
    console.log('mail', mail);
}