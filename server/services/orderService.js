const productRepository = require('../repositories/productRepository');
const orderRepository = require('../repositories/orderRepository');

class OrderService {
    async createOrder(productId, quantity) {
        const product = await productRepository.findById(productId);
        if (!product) {
            throw new Error('Product not found');
        }

        const stockDeducted = await productRepository.decreaseStock(productId, quantity);

        if (!stockDeducted) {
            throw new Error('Insufficient stock');
        }

        const order = await orderRepository.create({
            productId,
            quantity,
            status: 'CONFIRMED'
        });

        return order;
    }
}

module.exports = new OrderService();
