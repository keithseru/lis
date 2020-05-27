import crypto from 'crypto';

import User from '../models/user';
import { sendPasswordRecoveryMail, sendWelcomeMail } from '../services/mail';

export const registerUser = async (req, res, next) => {
    User.register(new User({
        name : req.body.name,
        phone : req.body.phone,
        email : req.body.email }), req.body.password, function(err, user) {
        if (err) {
            req.flash('error', err.message);
            return res.redirect('/auth/register')
        }

        sendWelcomeMail(user);

        req.flash('name', req.body.name);
        return res.redirect('/auth/success');
    });
}

export const createPasswordResetToken = async (req, res, next) => {
    const user = await User.findOne({ email: req.body.email });
    if(!user) {
        req.flash('error', 'No account with that email address exists!');
    }

    let token =  await crypto.randomBytes(20).toString('hex');
    user.resetPasswordToken = token;
    user.resetPasswordExpires = Date.now() + 3600000;
    await user.save();

    sendPasswordRecoveryMail(user, req.headers.host);

    req.flash('success', true);
    return res.redirect('/auth/recover');
}

export const resetPassword = async (req, res, next) => {
    const token = req.param.token;
    const user = await User.findOne({resetPasswordToken: token});
    
}
