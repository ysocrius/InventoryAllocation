const orderService = require('../services/orderService');

async function placeOrder(req, res) {
    try {
        const { productId, quantity } = req.body;

        if (!productId || !quantity) {
            return res.status(400).json({ error: 'ProductId and quantity are required' });
        }

        if (quantity <= 0) {
            return res.status(400).json({ error: 'Quantity must be positive' });
        }

        const order = await orderService.createOrder(productId, quantity);
        res.status(201).json(order);
    } catch (error) {
        if (error.message === 'Product not found' || error.message === 'Insufficient stock') {
            return res.status(400).json({ error: error.message });
        }
        res.status(500).json({ error: 'Internal server error' });
    }
}

module.exports = { placeOrder };
