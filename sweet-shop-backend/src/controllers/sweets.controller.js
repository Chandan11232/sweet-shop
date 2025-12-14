const sweetService = require('../services/sweets.service');

class SweetController {
    async createSweet(req, res, next) {
        try {
            const sweet = await sweetService.createSweet(req.body);
            res.status(201).json({
                status: 'success',
                sweet,
            });
        } catch (error) {
            next(error);
        }
    }

    async getAllSweets(req, res, next) {
        try {
            const sweets = await sweetService.getAllSweets();
            res.status(200).json({
                status: 'success',
                results: sweets.length,
                sweets,
            });
        } catch (error) {
            next(error);
        }
    }

    async searchSweets(req, res, next) {
        try {
            const sweets = await sweetService.searchSweets(req.query);
            res.status(200).json({
                status: 'success',
                results: sweets.length,
                sweets,
            });
        } catch (error) {
            next(error);
        }
    }

    async updateSweet(req, res, next) {
        try {
            const sweet = await sweetService.updateSweet(req.params.id, req.body);
            res.status(200).json({
                status: 'success',
                sweet,
            });
        } catch (error) {
            next(error);
        }
    }

    async deleteSweet(req, res, next) {
        try {
            await sweetService.deleteSweet(req.params.id);
            res.status(204).json({
                status: 'success',
                data: null,
            });
        } catch (error) {
            next(error);
        }
    }

    async purchaseSweet(req, res, next) {
        try {
            const sweet = await sweetService.purchaseSweet(req.params.id, req.body.quantity);
            res.status(200).json({
                status: 'success',
                sweet,
            });
        } catch (error) {
            next(error);
        }
    }

    async restockSweet(req, res, next) {
        try {
            const sweet = await sweetService.restockSweet(req.params.id, req.body.quantity);
            res.status(200).json({
                status: 'success',
                sweet,
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new SweetController();
