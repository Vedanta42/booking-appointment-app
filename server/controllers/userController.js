const User = require('../models/User');

exports.addUser = async (req, res) => {
    try {
        const { name, phone, email } = req.body;
        const user = await User.create({ name, phone, email });
        res.status(201).json({ id: user.id });
    } catch (error) {
        res.status(500).json({ error: 'Failed to add user' });
    }
};

exports.getUsers = async (req, res) => {
    try {
        const users = await User.findAll();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch users' });
    }
};

exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        await User.destroy({ where: { id } });
        res.status(200).json({ message: 'User deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete user' });
    }
};