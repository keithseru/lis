import crypto from 'crypto';

import User from '../models/user';
import { sendPasswordRecoveryMail, sendWelcomeMail } from '../services/mail';
import config from '../config';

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
        return res.redirect('/auth/recover');
    }

    let token =  await crypto.randomBytes(20).toString('hex');
    user.resetPasswordToken = token;
    user.resetPasswordExpires = Date.now() + 3600000;
    await user.save();

    sendPasswordRecoveryMail(user, config.hostUri);

    req.flash('success', 'A recovery link has been sent to your email address. Follow the link to reset your password within an hour.');
    res.redirect('/auth/recover');
}

export const checkPasswordResetToken = async (req, res, next) => {
    const token = req.params.token;
    const user = await User.findOne({
        resetPasswordToken: token,
        resetPasswordExpires: { $gt: Date.now() }
    });

    if(!user){
        req.flash('error', 'Password reset token is invalid or has expired.');
        return res.redirect('/auth/recover');
    }
    res.render('reset', {
        title: 'Reset Password',
        user,
        error: req.flash('error')
    });
}

export const resetPassword = async (req, res, next) => {
    const token = req.params.token;
    const user = await User.findOne({
        resetPasswordToken: token,
        resetPasswordExpires: { $gt: Date.now() }
    });

    if(req.body.password !== req.body.confirm){
        req.flash('error', 'The confirmation password does not match with the first');
        return res.redirect(`/auth/reset/${token}`);
    }

    user.setPassword(req.body.password);

    user.resetPasswordExpires = undefined;
    user.resetPasswordToken = undefined;

    await user.save();
    req.flash('success', 'Your password has been successfully reset. You can login with your new password.');
    res.redirect('/auth/recover');
}
