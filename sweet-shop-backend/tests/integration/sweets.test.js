const request = require('supertest');
const mongoose = require('mongoose');
require('dotenv').config();
const app = require('../../src/app');
const Sweet = require('../../src/models/sweet.model');
const User = require('../../src/models/user.model');
const { generateToken } = require('../../src/utils/jwt');

describe('Sweet Endpoints', () => {
    let adminToken;
    let userToken;

    beforeAll(async () => {
        await mongoose.connect(process.env.MONGODB_URI);
    });

    afterAll(async () => {
        await mongoose.connection.close();
    });

    beforeEach(async () => {
        await Sweet.deleteMany({});
        await User.deleteMany({});

        const admin = await User.create({
            name: 'Admin User',
            email: 'admin@example.com',
            password: 'password123',
            role: 'ADMIN',
        });
        adminToken = generateToken({ userId: admin._id, role: admin.role });

        const user = await User.create({
            name: 'Normal User',
            email: 'user@example.com',
            password: 'password123',
            role: 'USER',
        });
        userToken = generateToken({ userId: user._id, role: user.role });
    });

    describe('GET /api/sweets', () => {
        it('should get all sweets', async () => {
            await Sweet.create({ name: 'Sweet 1', category: 'Candy', price: 10, quantity: 10 });

            const res = await request(app).get('/api/sweets');
            expect(res.statusCode).toEqual(200);
            expect(res.body.sweets.length).toBe(1);
        });
    });

    describe('POST /api/sweets', () => {
        it('should create a sweet if admin', async () => {
            const res = await request(app)
                .post('/api/sweets')
                .set('Authorization', `Bearer ${adminToken}`)
                .send({
                    name: 'New Sweet',
                    category: 'Candy',
                    price: 5,
                    quantity: 20
                });

            expect(res.statusCode).toEqual(201);
            expect(res.body.sweet.name).toBe('New Sweet');
        });
    });
});
