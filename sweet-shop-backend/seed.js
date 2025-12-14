const mongoose = require('mongoose');
const Sweet = require('./src/models/sweet.model');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/sweetshop';

const seedData = [
    {
        name: 'Rainbow Macarons',
        category: 'Macaron',
        price: 12.99,
        quantity: 50,
        description: 'Assorted box of colorful, french-style macarons with various fillings.'
    },
    {
        name: 'Dark Chocolate Truffles',
        category: 'Chocolate',
        price: 15.50,
        quantity: 30,
        description: 'Handcrafted dark chocolate truffles dusted with cocoa powder.'
    },
    {
        name: 'Strawberry Gummy Bears',
        category: 'Gummy',
        price: 4.99,
        quantity: 100,
        description: 'Soft and chewy gummy bears made with real strawberry juice.'
    },
    {
        name: 'Caramel Sea Salt Fudge',
        category: 'Fudge',
        price: 8.99,
        quantity: 40,
        description: 'Creamy caramel fudge topped with a sprinkle of sea salt.'
    },
    {
        name: 'Peppermint Swirl Lollipops',
        category: 'Hard Candy',
        price: 2.50,
        quantity: 200,
        description: 'Classic peppermint flavored lollipops with a festive red and white swirl.'
    },
    {
        name: 'Hazelnut Praline Box',
        category: 'Chocolate',
        price: 18.00,
        quantity: 25,
        description: 'Luxury box of hazelnut pralines covered in milk chocolate.'
    },
    {
        name: 'Lemon Sherbet Drops',
        category: 'Hard Candy',
        price: 3.50,
        quantity: 150,
        description: 'Zesty lemon flavored hard candies with a fizzy sherbet center.'
    },
    {
        name: 'Turkish Delight',
        category: 'Jelly',
        price: 9.50,
        quantity: 60,
        description: 'Traditional rose-flavored Turkish delight dusted with powdered sugar.'
    }
];

const seedDatabase = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Clear existing sweets
        await Sweet.deleteMany({});
        console.log('🧹 Cleared existing sweets');

        // Insert new sweets
        await Sweet.insertMany(seedData);
        console.log('🍬 Added seed sweets');

        console.log('✅ Seeding complete!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding failed:', error);
        process.exit(1);
    }
};

seedDatabase();
