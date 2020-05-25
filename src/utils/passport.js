const LocalStrategy = require('passport-local').Strategy;

import User from '../models/user'

export const localPassport = () => {
    new LocalStrategy(User.authenticate());
}

export const serializer = () => {
    User.serializeUser();
}

export const deserializer = () => {
    User.deserializeUser()
}
