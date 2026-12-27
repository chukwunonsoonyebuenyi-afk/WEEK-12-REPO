
const User = require('../models/user.model');
const bcrypt = require('bcrypt');
const generateToken = require('../utils/generateToken');

// USER SIGNUP
const signupUser = async (userData) => {
    const { name, email, password } = userData;

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({
        email: normalizedEmail
    });

    if (existingUser) {
        const error = new Error('User already exists');
        error.statusCode = 409;
        throw error;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
        name,
        email: normalizedEmail,
        password: hashedPassword
    });

    return {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email
    };
};

// USER LOGIN
const loginUser = async (loginData) => {
    const { email, password } = loginData;

    const user = await User.findOne({
        email: email.toLowerCase().trim()
    }).select('+password');

    if (!user) {
        const error = new Error('Invalid email or password');
        error.statusCode = 401;
        throw error;
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        const error = new Error('Invalid email or password');
        error.statusCode = 401;
        throw error;
    }

    const token = generateToken(user._id);

    return {
        token,
        user: {
            id: user._id,
            name: user.name,
            email: user.email
        }
    };
};

module.exports = {
    signupUser,
    loginUser
};
