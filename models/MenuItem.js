const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  taste: {
    type: String,
    enum: ['sweet', 'spicy', 'sour'],  // values must match exactly
    required: true,
  },
  is_drink: {
    type: Boolean,
    default: false,
  },
  ingredients: {
    type: [String],   // change from String to array of strings
    default: 0,
  }
});


const MenuItem = mongoose.model('MenuItem', menuItemSchema);

module.exports = MenuItem;


