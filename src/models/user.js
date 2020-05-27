import mongoose from 'mongoose'
import passportLocalMongoose from 'passport-local-mongoose';

const { Schema } = mongoose;

const User = new Schema({
    name: String,
    email: String,
    phone: String,
    password: String,
    isAdmin: {
        type: Boolean,
        default: false
    },
    resetPasswordToken: String,
    resetPasswordExpires: Date
});

User.plugin(passportLocalMongoose, {
    usernameField: 'email',
    errorMessages : { UserExistsError : 'A user with the given email is already registered.' }
});

module.exports = mongoose.model('User', User);
