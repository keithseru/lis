import passport from 'passport';

export const isLoggedIn = (req, res, next) => {
    if(req.user) return next();

    return res.redirect('/auth/login');
}

export const isNotLoggedIn = (req, res, next) => {
    console.log('user', req.user);
    if(req.user) res.redirect('/');

    return next();
}
