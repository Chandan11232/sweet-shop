const User = require('../models/user.model');
const { generateToken } = require('../utils/jwt');
const { AppError } = require('../middleware/errorHandler');

class AuthService {
    async registerUser(data) {
        const { email, password, name } = data;

        const userExists = await User.findOne({ email });
        if (userExists) {
            throw new AppError('User already exists', 400);
        }

        const user = await User.create({
            email,
            password,
            name,
        });

        const token = generateToken({
            userId: user._id,
            email: user.email,
            role: user.role,
        });

        return {
            user: {
                id: user._id,
                email: user.email,
                name: user.name,
                role: user.role,
            },
            token,
        };
    }

    async loginUser(data) {
        const { email, password } = data;

        const user = await User.findOne({ email });
        if (!user || !(await user.matchPassword(password))) {
            throw new AppError('Invalid email or password', 401);
        }

        const token = generateToken({
            userId: user._id,
            email: user.email,
            role: user.role,
        });

        return {
            user: {
                id: user._id,
                email: user.email,
                name: user.name,
                role: user.role,
            },
            token,
        };
    }
}

module.exports = new AuthService();
