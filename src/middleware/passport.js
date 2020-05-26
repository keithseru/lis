import passport from 'passport';

export const isLoggedIn = (req, res, next) => {
    if(req.user) next();

    return res.redirect('/auth/login');
}

export const isNotLoggedIn = (req, res, next) => {
    if(!req.user) next();

    return res.redirect('/');
}
