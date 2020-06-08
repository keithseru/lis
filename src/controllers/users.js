import User from '../models/user';

export const getUsers = async (req, res, next) => {
    const users = await User.find({});
    res.render('users', { title: 'Users', user: req.user, users});
}