// Cart functionality
class Cart {
    constructor() {
        this.items = this.loadFromStorage();
        this.updateCartDisplay();
        this.bindEvents();
    }

    loadFromStorage() {
        const saved = localStorage.getItem('shophub_cart');
        return saved ? JSON.parse(saved) : [];
    }

    saveToStorage() {
        localStorage.setItem('shophub_cart', JSON.stringify(this.items));
    }

    addItem(productId, quantity = 1) {
        const product = getProductById(productId);
        if (!product) return;

        const existingItem = this.items.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                id: productId,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: quantity
            });
        }

        this.saveToStorage();
        this.updateCartDisplay();
        this.showAddedNotification(product.name);
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveToStorage();
        this.updateCartDisplay();
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(0, quantity);
            if (item.quantity === 0) {
                this.removeItem(productId);
            } else {
                this.saveToStorage();
                this.updateCartDisplay();
            }
        }
    }

    clearCart() {
        this.items = [];
        this.saveToStorage();
        this.updateCartDisplay();
    }

    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    updateCartDisplay() {
        const cartCountElements = document.querySelectorAll('#cartCount');
        const itemCount = this.getItemCount();
        
        cartCountElements.forEach(element => {
            element.textContent = itemCount;
            if (itemCount > 0) {
                element.classList.add('cart-pulse');
                setTimeout(() => element.classList.remove('cart-pulse'), 300);
            }
        });
    }

    showAddedNotification(productName) {
        // Create and show a temporary notification
        const notification = document.createElement('div');
        notification.className = 'alert alert-success position-fixed';
        notification.style.cssText = 'top: 100px; right: 20px; z-index: 9999; max-width: 300px;';
        notification.innerHTML = `
            <i class="fas fa-check-circle me-2"></i>
            <strong>${productName}</strong> added to cart!
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    bindEvents() {
        // Add to cart buttons
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('add-to-cart') || e.target.parentElement.classList.contains('add-to-cart')) {
                const button = e.target.classList.contains('add-to-cart') ? e.target : e.target.parentElement;
                const productId = parseInt(button.dataset.productId);
                const quantity = parseInt(button.dataset.quantity) || 1;
                this.addItem(productId, quantity);
            }
        });
    }
}

// Initialize cart
const cart = new Cart();

// Make cart globally accessible
window.cart = cart;