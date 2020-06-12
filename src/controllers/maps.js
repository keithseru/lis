import MapData from '../models/map';
import config from '../config';

const { mapKey } = config;

export const getUserMaps = async (req, res, next) => {
    const maps = await MapData.find({user: req.params.user});
    res.render('users/maps', {title: 'User Maps', user: req.user, maps});
}

export const getMaps = async (req, res, next) => {
    const maps = await MapData.find({client: req.params.user});
    res.render('users/maps', {title: 'Maps', user: req.user, maps});
}

export const addMap = async (req, res, next) => {
    try {
        const { title, zoom, content, lat, lon } = req.body;
        const map = new MapData({
            title,
            zoom,
            center: {
                type: "Point",
                coordinates: [
                    parseFloat(lat),
                    parseFloat(lon)
                ]
            },
            content,
            client: req.user.id,
            owner: req.body.client
        });
        await map.save();
        res.redirect('/');
    } catch (error) {
        console.log(error);
        res.redirect('/');
    }
}

export const getMap = async (req, res, next) => {
    const map = await MapData.findOne({_id: req.params.map});

    if(!map) return res.status(404).render('errors/404');

    if(req.query.file === "json") return res.send(map.content);

    res.render('maps/map', {
        title: map.title,
        map,
        user: req.user,
        mapKey
    });
}