import MapData from '../models/map';

export const getUserMaps = async (req, res, next) => {
    const maps = await MapData.find({user: req.params.user});
    res.render('users/maps', {title: 'User Maps', user: req.user, maps});
}
