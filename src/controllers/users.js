import User from '../models/user';
import MapData from '../models/map';

export const getUsers = async (req, res, next) => {
    const query = 
    (req.user.role === "admin") ? {role: "client"} : {role: "user", createdBy: req.user.id};
    const users = await User.find(query);
    res.render('users', { title: 'Users', user: req.user, users});
}

export const getUser = async (req, res, next) => {
    try{
        const user = await User.findById(req.params.user);
        const query = (user.role === 'client') ? {client: req.params.user} : {owner: req.params.user};
        const maps = await MapData.find(query).populate('owner');;
        const users = await User.find({role: "user", createdBy: req.params.user})

        res.render('users/user',{title: user.name, user: req.user, curr_user: user, maps, users });
    }catch(error){
        res.redirect('/dashboard');
    }
}

export const addUser = async (req, res, next) => {
    try{
        const userExists = await User.findOne({email:req.body.email});
        if(userExists){
            req.flash('error', 'A user with this email already exists.');
            return res.redirect('/dashboard');
        }
        const role = (req.user.role === "admin") ? "client" : "user";
        const user = new User({
            name : req.body.name,
            phone : req.body.phone,
            email : req.body.email,
            role,
            createdBy : req.user.id });
        await user.setPassword(req.body.password);
        await user.save();
        res.redirect('/dashboard');
    }catch(err){
        req.flash('error', err.message);
        res.redirect('/dashboard');
    }
}

export const updateUser = async (req, res, next) => {
    try{
        const user = await User.findById(req.params.user);

        if(!user){
            req.flash('error', 'Unidentified user ID in request');
            return res.redirect('/dashboard');
        }

        await User.findOneAndUpdate(
            { _id: req.params.user },
            { $set: req.body },
        );

        res.redirect('/dashboard');
    }catch(err){
        req.flash('error', err.message);
        res.redirect('/dashboard');
    }
}

export const deleteUser = async (req, res, next) => {
    try{
        await MapData.deleteMany({client: req.params.user});
        await User.deleteMany({createdBy: req.params.user});
        await User.deleteOne({_id: req.params.user});
        req.flash('success', 'You have successfully deleted a user.');
        res.redirect('/dashboard');
    }catch(err){
        req.flash('error', err.message);
        res.redirect('/dashboard');
    }
}