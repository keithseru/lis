export const isLoggedIn = (req, res, next) => {
    if(req.user) return next();

    return res.redirect('/auth/login');
}

export const isNotLoggedIn = (req, res, next) => {
    if(req.user) return res.redirect('/');

    return next();
}

export const isAdmin = (req, res, next) => {
    if(req.user.isAdmin) return next();

    return res.status(401).render('errors/unauthorized', { title: 'Unauthorised', user: req.user });
}