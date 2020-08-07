import mongoose from 'mongoose';
import passportLocalMongoose from 'passport-local-mongoose';

const { Schema } = mongoose;

const User = new Schema({
    name: {
        type: String
    },
    email: {
        type: String
    },
    phone: {
        type: String
    },
    password: {
        type: String
    },
    role: {
        type: String,
        default: "user"
    },
    status: {
        type: String,
        default: "active"
    },
    maps: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'MapData',
    }],
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    resetPasswordToken: String,
    resetPasswordExpires: Date,
}, {
    timestamps: true,
});

User.plugin(passportLocalMongoose, {
    usernameField: 'email',
    findByUsername: function(model, queryParameters) {
        queryParameters.status = 'active';
        return model.findOne(queryParameters);
    },
    errorMessages : { UserExistsError : 'A user with the given email is already registered.' }
});

module.exports = mongoose.model('User', User);
