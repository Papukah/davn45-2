const express = require('express');
const mongoose = require('mongoose');
const Product = require('./productModel');

const app = express();
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/techInventory');

app.post('/api/products', async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.get('/api/products', async (req, res) => {
    try {
        const filter = {};

        if (req.query.category) {
            filter.category = req.query.category;
        }

        if (req.query.maxPrice) {
            filter.price = { $lt: Number(req.query.maxPrice) };
        }

        if (req.query.lowStock === 'true') {
            filter.stockAmount = { $lt: 5 };
        }

        const products = await Product.find(filter);
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.patch('/api/products/:id', async (req, res) => {
    try {
        const updated = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { returnDocument: 'after', runValidators: true }
        );

        if (!updated) {
            return res.status(404).json({ error: 'პროდუქტი ვერ მოიძებნა' });
        }

        res.json(updated);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.delete('/api/products/:id', async (req, res) => {
    try {
        const result = await Product.deleteOne({ _id: req.params.id });

        if (result.deletedCount === 0) {
            return res.status(404).json({ error: 'პროდუქტი ვერ მოიძებნა' });
        }

        res.json({ message: 'პროდუქტი წარმატებით წაიშალა' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});

//postmanit naxav