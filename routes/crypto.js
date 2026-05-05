const express = require('express');
const Crypto = require('../models/Crypto');
const router = express.Router();

// GET /crypto - All tradable cryptocurrencies (recent first)
router.get('/crypto', async (req, res) => {
  try {
    const cryptos = await Crypto.find().sort({ updatedAt: -1 }).limit(100);
    res.json(cryptos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// GET /crypto/gainers - Top gainers (highest % change)
router.get('/crypto/gainers', async (req, res) => {
  try {
    const gainers = await Crypto.find({ change24h: { $gt: 0 } })
      .sort({ change24h: -1 })
      .limit(20);
    res.json(gainers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// GET /crypto/new - New listings (newest first)
router.get('/crypto/new', async (req, res) => {
  try {
    const news = await Crypto.find().sort({ createdAt: -1 }).limit(20);
    res.json(news);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// POST /crypto - Add new cryptocurrency
router.post('/crypto', async (req, res) => {
  try {
    const { name, symbol, price, image, change24h } = req.body;
    if (!name || !symbol || !price || !image || change24h === undefined) {
      return res.status(400).json({ msg: 'Name, symbol, price, image, and 24h change required' });
    }
    if (price < 0 || !Number.isFinite(price)) {
      return res.status(400).json({ msg: 'Price must be valid non-negative number' });
    }

    const existing = await Crypto.findOne({ symbol: symbol.toUpperCase() });
    if (existing) {
      return res.status(409).json({ msg: `Symbol ${symbol} already exists` });
    }

    const crypto = new Crypto({ name, symbol: symbol.toUpperCase(), price, image, change24h });
    await crypto.save();

    res.status(201).json({
      msg: 'Cryptocurrency added successfully',
      crypto
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;

