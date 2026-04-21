const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Property = require('./models/Property');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

dotenv.config();

const cities = ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Thane', 'Aurangabad'];
const areas = {
    'Mumbai': ['Andheri', 'Bandra', 'Dadar'],
    'Pune': ['Wakad', 'Hinjewadi', 'Kothrud'],
    'Nagpur': ['Dharampeth', 'Mahal', 'Wardhaman Nagar'],
    'Nashik': ['Panchavati', 'Indira Nagar', 'College Road'],
    'Thane': ['Kopri', 'Naupada', 'Vasant Vihar'],
    'Aurangabad': ['CIDCO', 'Ulkanagari', 'Jalna Road']
};

const strictPropertyTypes = ['1BHK', '2BHK', '3BHK', 'Villa', 'Apartment'];
const priceBuckets = [500000, 1000000, 2500000, 5000000, 10000000];

const images = [
    'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60',
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60'
];

const generateProperties = async () => {
    await connectDB();
    try {
        await Property.deleteMany(); 
        await User.deleteMany();
        console.log('Cleared existing properties and users');

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('123456', salt);

        // Core Users
        const admin = await User.create({ name: 'Admin User', email: 'admin@gharsetu.com', password: hashedPassword, role: 'admin' });
        const owner = await User.create({ name: 'Owner Sharma', email: 'owner@gharsetu.com', password: hashedPassword, role: 'owner' });
        await User.create({ name: 'Buyer Patil', email: 'buyer@gharsetu.com', password: hashedPassword, role: 'buyer' });

        const properties = [];
        
        let counter = 0;
        // Generate systematic combinations!
        for (const city of cities) {
            for (const pType of strictPropertyTypes) {
                // Ensure 3-5 properties per type
                const copies = Math.floor(Math.random() * 3) + 3; // 3 to 5
                
                for(let i=0; i < copies; i++) {
                    const price = priceBuckets[Math.floor(Math.random() * priceBuckets.length)];
                    const area = areas[city][Math.floor(Math.random() * areas[city].length)];
                    const purpose = Math.random() > 0.5 ? 'buy' : 'rent';
                    counter++;

                    properties.push({
                        title: `Stunning ${pType} in ${area}`,
                        price: price,
                        city: city,
                        area: area,
                        description: `A stunning ${pType} property located in ${city}. Perfect for families.`,
                        image: images[counter % 5],
                        propertyType: pType,
                        purpose: purpose,
                        phone: '9876543210',
                        email: 'contact@gharsetu.com',
                        isVerified: true, 
                        status: 'approved',
                        owner: owner._id
                    });
                }
            }
        }

        await Property.insertMany(properties);
        console.log(`Successfully seeded ${counter} mathematically strict properties!`);
        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

generateProperties();
