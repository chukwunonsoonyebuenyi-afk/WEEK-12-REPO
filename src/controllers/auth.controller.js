
const authService = require('../services/auth.service');

const {
    signupSchema,
    loginSchema
} = require('../validation/auth.validation');

// USER SIGNUP
const signup = async (req, res, next) => {
    try {
        const { error, value } = signupSchema.validate(req.body);

        if (error) {
            return res.status(400).json({
                message: error.details[0].message
            });
        }

        const user = await authService.signupUser(value);

        return res.status(201).json({
            message: 'User registered successfully',
            user
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'User already exists'
            });
        }

        next(error);
    }
};

// USER LOGIN
const login = async (req, res, next) => {
    try {
        const { error, value } = loginSchema.validate(req.body);

        if (error) {
            return res.status(400).json({
                message: error.details[0].message
            });
        }

        const result = await authService.loginUser(value);

        return res.status(200).json({
            message: 'Login successful',
            ...result
        });

    } catch (error) {
        next(error);
    }
};

// EXPORT FUNCTIONS
module.exports = {
    signup,
    login
};
