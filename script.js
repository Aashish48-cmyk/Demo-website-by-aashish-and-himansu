// Product data
const products = [
    { id: 1, name: 'Wireless Headphones', price: 199.99, category: 'gadgets', image: '🎧' },
    { id: 2, name: 'Smart Watch Pro', price: 299.99, category: 'gadgets', image: '⌚' },
    { id: 3, name: 'Smartphone X1', price: 799.99, category: 'gadgets', image: '📱' },
    { id: 4, name: 'Gaming Laptop', price: 1299.99, category: 'gadgets', image: '💻' },
    { id: 5, name: 'Cotton T-Shirt', price: 29.99, category: 'clothes', image: '👕' },
    { id: 6, name: 'Denim Jacket', price: 89.99, category: 'clothes', image: '🧥' },
    { id: 7, name: 'Classic Watch', price: 149.99, category: 'watches', image: '⌚' },
    { id: 8, name: 'Sports Watch', price: 199.99, category: 'watches', image: '⌚' },
    { id: 9, name: 'Aviator Sunglasses', price: 79.99, category: 'glasses', image: '🕶️' },
    { id: 10, name: 'Reading Glasses', price: 39.99, category: 'glasses', image: '👓' },
    { id: 11, name: 'Running Shoes', price: 119.99, category: 'shoes', image: '👟' },
    { id: 12, name: 'Leather Boots', price: 189.99, category: 'shoes', image: '🥾' }
];

let cart = [];

// DOM elements
const productsGrid = document.getElementById('products-grid');
const cartModal = document.getElementById('cart-modal');
const cartCount = document.querySelector('.cart-count');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const categoryCards = document.querySelectorAll('.category-card');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderProducts(products);
    updateCartCount();
    setupEventListeners();
});

function setupEventListeners() {
    // Mobile menu
    menuToggle.addEventListener('click', toggleMobileMenu);
    
    // Category filters
    categoryCards.forEach(card => {
        card.addEventListener('click', () => filterByCategory(card.dataset.category));
    });
    
    // Cart modal
    document.querySelector('.cart').addEventListener('click', () => {
        cartModal.style.display = 'block';
        renderCartItems();
    });
    
    // Close modal
    document.querySelector('.close').addEventListener('click', () => {
        cartModal.style.display = 'none';
    });
    
    // Modal outside click
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });
    
    // CTA button
    document.querySelector('.cta-btn').addEventListener('click', () => {
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    });
}

function renderProducts(productList) {
    productsGrid.innerHTML = '';
    productList.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.innerHTML = `
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

function filterByCategory(category) {
    const filtered = category === 'all' ? products : products.filter(p => p.category === category);
    renderProducts(filtered);
    
    // Visual feedback
    categoryCards.forEach(c => c.style.transform = 'none');
    event.currentTarget.style.transform = 'scale(1.05)';
    setTimeout(() => {
        event.currentTarget.style.transform = 'none';
    }, 200);
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartCount();
    
    // Visual feedback
    const btn = event.target.closest('.add-to-cart');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> Added!';
    btn.style.background = '#28a745';
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '#667eea';
    }, 1500);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    renderCartItems();
    updateCartCount();
}

function updateCartQuantity(id, change) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            renderCartItems();
            updateCartCount();
        }
    }
}

function renderCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
        cartTotal.textContent = '0';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">${item.image}</div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>$${item.price.toFixed(2)} x ${item.quantity}</p>
                <div>
                    <button onclick="updateCartQuantity(${item.id}, -1)">-</button>
                    <span style="margin: 0 10px;">${item.quantity}</span>
                    <button onclick="updateCartQuantity(${item.id}, 1)">+</button>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function toggleMobileMenu() {
    nav.classList.toggle('active');
}

// Checkout (demo)
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('checkout-btn')) {
        if (cart.length === 0) {
            alert('Your cart is empty!');
        } else {
            alert(`Thank you for your purchase! Total: $${cartTotal.textContent}`);
            cart = [];
            updateCartCount();
            renderCartItems();
            cartModal.style.display = 'none';
        }
    }
});

// Smooth scrolling for nav links
document.querySelectorAll('a[href^=\"#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
