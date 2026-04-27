const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  capacity: { type: Number, required: true },
  price: { type: Number, required: true },
  imageUrl: { type: String, required: true },
  amenities: [{ type: String }],
});

module.exports = mongoose.model('Room', roomSchema);
