const express = require('express');
const router = express.Router();
const Owner = require('../models/ownersModel');

router.get('/', async (req, res) => {
  try {
    const owners = await Owner.find();  
    res.status(200).json(owners);
    } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;