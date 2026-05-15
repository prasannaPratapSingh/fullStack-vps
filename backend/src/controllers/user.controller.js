import user from "../models/user.model.js";

export const createUser = async (req, res) => {
    try {
        const { name, email } = req.body;
        const newUser = new user({ name, email });
        await newUser.save();
        res.status(201).json({ message: 'User created successfully', user: newUser });
    } catch (error) {
        res.status(500).json({ message: 'Error creating user', error: error.message });
    }
}

export const getAllUsers = async (req, res) => {
    try {
        const users = await user.find();
        res.status(200).json({ message: 'Users retrieved successfully', users });
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving users', error: error.message });
    }
}

export default { createUser, getAllUsers };