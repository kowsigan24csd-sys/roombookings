require('dotenv').config();
const mongoose = require('mongoose');
const Room = require('./models/Room');

const seedRooms = [
  {
    name: 'Ocean View Suite',
    description: 'A luxurious suite with a breathtaking view of the ocean. Perfect for couples or solo travelers seeking relaxation.',
    capacity: 2,
    price: 250,
    imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    amenities: ['King Bed', 'Ocean View', 'Balcony', 'Mini Bar', 'Free Wi-Fi']
  },
  {
    name: 'Executive Boardroom',
    description: 'A modern, fully-equipped boardroom designed for high-level meetings and presentations.',
    capacity: 12,
    price: 150,
    imageUrl: 'https://images.unsplash.com/photo-1517502884422-41eaead166d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    amenities: ['Projector', 'Whiteboard', 'Conference Phone', 'High-Speed Internet']
  },
  {
    name: 'Cozy Studio',
    description: 'A compact and stylish studio ideal for short stays and business travelers.',
    capacity: 1,
    price: 90,
    imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    amenities: ['Queen Bed', 'Workspace', 'Kitchenette', 'Free Wi-Fi']
  },
  {
    name: 'Grand Event Hall',
    description: 'Spacious hall perfect for weddings, conferences, and large social gatherings.',
    capacity: 200,
    price: 1200,
    imageUrl: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    amenities: ['Stage', 'Sound System', 'Catering Area', 'Lighting Controls']
  }
];

mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/room_booking')
.then(async () => {
  console.log('MongoDB connected for seeding...');
  await Room.deleteMany();
  console.log('Cleared existing rooms.');
  await Room.insertMany(seedRooms);
  console.log('Inserted seed rooms.');
  mongoose.disconnect();
})
.catch((err) => {
  console.error('Seeding error:', err);
  mongoose.disconnect();
});
