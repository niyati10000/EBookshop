// Order and Delivery Service
const OrderService = {
    // Place a new order
    placeOrder(userId, username, items, paymentMethod, total) {
        if (!window.DB) return null;

        // Generate custom order ID and Date
        const orderIdNumber = Math.floor(100000 + Math.random() * 900000);
        const orderId = `#BK${orderIdNumber}`;
        
        const dateOptions = { day: 'numeric', month: 'long', year: 'numeric' };
        const formattedDate = new Date().toLocaleDateString('en-GB', dateOptions);

        const newOrder = {
            userId,
            username,
            items: items.map(item => ({
                title: item.title,
                price: parseFloat(item.price) || 0,
                imgSrc: item.imgSrc || item.image || 'default.jpg',
                author: item.author || 'Unknown Author'
            })),
            paymentMethod,
            total: parseFloat(total) || 0,
            status: 'Owl Post Dispatched', // Default tracking stage
            date: formattedDate,
            orderId,
            deliveryStatus: 'Dispatched from Owl Post Depository'
        };

        return window.DB.insert('orders', newOrder);
    },

    // Get orders belonging to a specific wizard
    getOrdersByUser(userId) {
        if (!window.DB) return [];
        return window.DB.find('orders', o => o.userId === userId);
    },

    // Get all orders (Admin)
    getAllOrders() {
        if (!window.DB) return [];
        return window.DB.find('orders');
    },

    // Update order status (Admin)
    updateOrderStatus(orderId, status) {
        if (!window.DB) return null;
        
        let deliveryStatus = '';
        switch(status) {
            case 'Owl Post Dispatched':
                deliveryStatus = 'Dispatched from Owl Post Depository';
                break;
            case 'Flying in Transit':
                deliveryStatus = 'Flying across coordinates via Owl Express';
                break;
            case 'Delivered':
                const dateOptions = { day: 'numeric', month: 'long', year: 'numeric' };
                const today = new Date().toLocaleDateString('en-GB', dateOptions);
                deliveryStatus = `Dropped at window sill on ${today}`;
                break;
            default:
                deliveryStatus = status;
        }

        const order = window.DB.findOne('orders', o => o.id === orderId || o.orderId === orderId);
        if (order) {
            return window.DB.update('orders', order.id, { status, deliveryStatus });
        }
        return null;
    }
};

window.OrderService = OrderService;
