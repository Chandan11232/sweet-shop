const Sweet = require('../models/sweet.model');
const { AppError } = require('../middleware/errorHandler');

class SweetService {
    async createSweet(data) {
        return await Sweet.create(data);
    }

    async getAllSweets() {
        return await Sweet.find({}).sort({ createdAt: -1 });
    }

    async searchSweets(params) {
        const { query, category, minPrice, maxPrice } = params;
        const filter = {};

        if (query) {
            filter.name = { $regex: query, $options: 'i' };
        }

        if (category) {
            filter.category = category;
        }

        if (minPrice !== undefined || maxPrice !== undefined) {
            filter.price = {};
            if (minPrice !== undefined) filter.price.$gte = minPrice;
            if (maxPrice !== undefined) filter.price.$lte = maxPrice;
        }

        return await Sweet.find(filter).sort({ createdAt: -1 });
    }

    async getSweetById(id) {
        const sweet = await Sweet.findById(id);
        if (!sweet) {
            throw new AppError('Sweet not found', 404);
        }
        return sweet;
    }

    async updateSweet(id, data) {
        const sweet = await Sweet.findByIdAndUpdate(id, data, {
            new: true,
            runValidators: true,
        });
        if (!sweet) {
            throw new AppError('Sweet not found', 404);
        }
        return sweet;
    }

    async deleteSweet(id) {
        const sweet = await Sweet.findByIdAndDelete(id);
        if (!sweet) {
            throw new AppError('Sweet not found', 404);
        }
        return { message: 'Sweet deleted successfully' };
    }

    async purchaseSweet(id, quantity) {
        const sweet = await this.getSweetById(id);

        if (sweet.quantity < quantity) {
            throw new AppError(`Insufficient stock. Only ${sweet.quantity} available.`, 400);
        }

        sweet.quantity -= quantity;
        await sweet.save();
        return sweet;
    }

    async restockSweet(id, quantity) {
        const sweet = await this.getSweetById(id);
        sweet.quantity += quantity;
        await sweet.save();
        return sweet;
    }
}

module.exports = new SweetService();
