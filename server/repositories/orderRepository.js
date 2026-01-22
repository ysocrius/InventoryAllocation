const { getDb } = require('../database/db');
const { v4: uuidv4 } = require('uuid');

class OrderRepository {
    async create(orderData) {
        const db = getDb();
        const id = uuidv4();
        const { productId, quantity, status } = orderData;

        await db.run(
            'INSERT INTO orders (id, productId, quantity, status) VALUES (?, ?, ?, ?)',
            [id, productId, quantity, status]
        );

        return { id, productId, quantity, status };
    }
}

module.exports = new OrderRepository();
