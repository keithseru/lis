import User from '../models/user';

export const getUsers = async (req, res, next) => {
    const query = 
    (req.user.role === "admin") ? {role: "client"} : {role: "user", createdBy: req.user.id};
    const users = await User.find(query);
    res.render('users', { title: 'Users', user: req.user, users});
}

export const addUser = async (req, res, next) => {
    try{
        const userExists = await User.findOne({email:req.body.email});
        if(userExists){
            req.flash('error', 'A user with this email already exists.');
            return res.redirect('/');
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
        res.redirect('/');
    }catch(err){
        req.flash('error', err.message);
        res.redirect('/');
    }
}

export const updateUser = async (req, res, next) => {
    try{
        const user = await User.findById(req.params.user);

        if(!user){
            req.flash('error', 'Unidentified user ID in request');
            return res.redirect('/');
        }

        await User.findOneAndUpdate(
            { _id: req.params.user },
            { $set: req.body },
        );

        res.redirect('/');
    }catch(err){
        req.flash('error', err.message);
        res.redirect('/');
    }
}