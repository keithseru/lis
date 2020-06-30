import MapData from '../models/map';

export const canAcessMap = async (req, res, next) => {
    if(req.user.role === 'admin') return next();

    const map = await MapData.findOne({_id: req.params.map});

    if(req.user._id.equals(map.client)) return next();

    if(req.user._id.equals(map.owner)) return next();

    return res.status(401).render('errors/unauthorized', { title: 'Unauthorised', user: req.user });
}