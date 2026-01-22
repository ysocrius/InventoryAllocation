const { getDb } = require('../database/db');

class ProductRepository {
    async findById(id) {
        const db = getDb();
        return await db.get('SELECT * FROM products WHERE id = ?', [id]);
    }

    async decreaseStock(id, quantity) {
        const db = getDb();
        const result = await db.run(
            'UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?',
            [quantity, id, quantity]
        );
        return result.changes > 0;
    }
}

module.exports = new ProductRepository();
