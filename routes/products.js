const express = require('express');
const router = express.Router();
let products = require('../data/products'); 

router.get('/', (req, res) => {
    
    res.json(products);
});


router.post('/', (req, res) => {
    const newProduct = req.body; 

    if (!newProduct.name || !newProduct.price) {
        return res.status(400).json({ message: 'Product name and price are required.' });
    }

  
    newProduct.id = 'p' + Date.now();
    products.push(newProduct);
    res.status(201).json(newProduct);
});

module.exports = router;