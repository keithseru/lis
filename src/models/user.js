import mongoose from 'mongoose'
const Schema = mongoose.Schema;
const passportLocalMongoose = require('passport-local-mongoose');

const User = new Schema({
    name: String,
    email: String,
    phone: String,
    password: String
});

User.plugin(passportLocalMongoose, {
    usernameField: 'email',
    errorMessages : { UserExistsError : 'A user with the given email is already registered.' }
});

module.exports = mongoose.model('User', User);
