const authService = require('../services/auth.service');

class AuthController {
    async register(req, res, next) {
        try {
            const result = await authService.registerUser(req.body);
            res.status(201).json({
                status: 'success',
                ...result,
            });
        } catch (error) {
            next(error);
        }
    }

    async login(req, res, next) {
        try {
            const result = await authService.loginUser(req.body);
            res.status(200).json({
                status: 'success',
                ...result,
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new AuthController();
