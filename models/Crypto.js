const mongoose = require('mongoose');

const cryptoSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  symbol: { type: String, required: true, uppercase: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  image: { type: String, required: true },
  change24h: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Crypto', cryptoSchema);

