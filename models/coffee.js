const mongoose = require('mongoose');

const coffeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  cafe: String,
  description: String,
  price: Number,
  rating: { type: Number, min: 1, max: 5 }
});

const Coffee = mongoose.model('Coffee', coffeeSchema);

module.exports = Coffee