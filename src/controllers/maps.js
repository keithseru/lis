import MapData from '../models/map';
import User from '../models/user';
import config from '../config';

const { mapKey } = config;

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
        res.redirect('/dashboard');
    } catch (error) {
        console.log(error);
        res.redirect('/dashboard');
    }
}

export const getUserMaps = async (req, res, next) => {
    const maps = await MapData.find({user: req.params.user});
    res.render('users/maps', {title: 'User Maps', user: req.user, maps});
}

export const getMaps = async (req, res, next) => {
    const maps = await MapData.find({client: req.params.user}).populate('owner');;
    res.render('users/maps', {title: 'Maps', user: req.user, maps});
}

export const getMap = async (req, res, next) => {
    const map = await MapData.findOne({_id: req.params.map}).populate('owner');;

    if(!map) return res.status(404).render('errors/404');

    if(req.query.file === "json") return res.send(map.content);

    res.render('maps/map', {
        title: map.title,
        map,
        user: req.user,
        mapKey
    });
}

export const editMap = async (req, res, next) => {
    try{
        const map = await MapData.findOne({_id: req.params.map});
        
        if(!map) return res.status(404).render('errors/404');

        if(req.method == 'POST'){
            const { title, zoom, content, lat, lon } = req.body;
            await MapData.findOneAndUpdate(
                { _id: req.params.map },
                { $set: {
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
                } },
            );
            req.flash('success', 'Map updated succesfully');
            res.redirect(req.originalUrl);
        }else{
            const users = await User.find({role: 'user', createdBy: req.user.id});
            res.render('maps/edit', {
                title: map.title,
                map,
                users,
                user: req.user
            });
        }
    } catch (error) {
        console.log(error);
        res.redirect('/dashboard');
    }

}

export const deleteMap = async (req, res, next) => {
    try{
        await MapData.deleteOne({_id: req.params.map});
        req.flash('success', 'Map deleted.');
        res.redirect('/dashboard');
    } catch (error) {
        console.log(error);
        res.redirect('/dashboard');
    }
}