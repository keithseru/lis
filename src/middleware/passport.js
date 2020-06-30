import url from 'url';

export const isLoggedIn = (req, res, next) => {
    if(req.user) return next();

    return res.redirect(`/auth/login?r=${url.format(req.originalUrl)}`);
}

export const isNotLoggedIn = (req, res, next) => {
    if(req.user) return res.redirect('/dashboard');

    return next();
}

export const isAdmin = (req, res, next) => {
    if(req.user.role === 'admin') return next();

    return res.status(401).render('errors/unauthorized', { title: 'Unauthorised', user: req.user });
}

export const isClient = (req, res, next) => {
    if(req.user.role === 'client') return next();

    return res.status(401).render('errors/unauthorized', { title: 'Unauthorised', user: req.user });
}

export const isUser = (req, res, next) => {
    if(req.user.role === 'user') return next();

    return res.status(401).render('errors/unauthorized', { title: 'Unauthorised', user: req.user });
}
