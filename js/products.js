// Sample product data
const products = [
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        price: 89.99,
        category: "electronics",
        rating: 4.5,
        reviews: 156,
        image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg",
        images: [
            "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg",
            "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg",
            "https://images.pexels.com/photos/205926/pexels-photo-205926.jpeg"
        ],
        description: "Premium wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.",
        features: [
            "Active Noise Cancellation",
            "30-hour battery life",
            "Quick charge technology",
            "Premium sound quality",
            "Comfortable over-ear design"
        ],
        inStock: true,
        stockQuantity: 25
    },
    {
        id: 2,
        name: "Organic Cotton T-Shirt",
        price: 24.99,
        category: "clothing",
        rating: 4.2,
        reviews: 89,
        image: "https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg",
        images: [
            "https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg",
            "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg"
        ],
        description: "Soft, comfortable organic cotton t-shirt. Available in multiple colors and sizes.",
        features: [
            "100% Organic Cotton",
            "Pre-shrunk fabric",
            "Machine washable",
            "Available in 5 colors",
            "Sustainable production"
        ],
        inStock: true,
        stockQuantity: 50
    },
    {
        id: 3,
        name: "Smart Fitness Watch",
        price: 199.99,
        category: "electronics",
        rating: 4.7,
        reviews: 203,
        image: "https://images.pexels.com/photos/1162983/pexels-photo-1162983.jpeg",
        images: [
            "https://images.pexels.com/photos/1162983/pexels-photo-1162983.jpeg",
            "https://images.pexels.com/photos/1034063/pexels-photo-1034063.jpeg"
        ],
        description: "Advanced fitness tracking with heart rate monitoring, GPS, and smartphone integration.",
        features: [
            "Heart rate monitoring",
            "Built-in GPS",
            "Water resistant",
            "7-day battery life",
            "Sleep tracking"
        ],
        inStock: true,
        stockQuantity: 15
    },
    {
        id: 4,
        name: "Ceramic Plant Pot Set",
        price: 34.99,
        category: "home",
        rating: 4.3,
        reviews: 67,
        image: "https://images.pexels.com/photos/1055379/pexels-photo-1055379.jpeg",
        images: [
            "https://images.pexels.com/photos/1055379/pexels-photo-1055379.jpeg",
            "https://images.pexels.com/photos/1005058/pexels-photo-1005058.jpeg"
        ],
        description: "Beautiful ceramic plant pot set with drainage holes. Perfect for indoor plants and herbs.",
        features: [
            "Set of 3 pots",
            "Drainage holes included",
            "Modern minimalist design",
            "Suitable for various plant sizes",
            "Easy to clean ceramic material"
        ],
        inStock: true,
        stockQuantity: 30
    },
    {
        id: 5,
        name: "Running Shoes",
        price: 79.99,
        category: "sports",
        rating: 4.6,
        reviews: 145,
        image: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg",
        images: [
            "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg",
            "https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg"
        ],
        description: "Lightweight running shoes with superior cushioning and breathable mesh upper.",
        features: [
            "Lightweight design",
            "Superior cushioning",
            "Breathable mesh upper",
            "Non-slip sole",
            "Available in multiple sizes"
        ],
        inStock: true,
        stockQuantity: 40
    },
    {
        id: 6,
        name: "Leather Handbag",
        price: 129.99,
        category: "clothing",
        rating: 4.4,
        reviews: 92,
        image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg",
        images: [
            "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg",
            "https://images.pexels.com/photos/1054777/pexels-photo-1054777.jpeg"
        ],
        description: "Elegant leather handbag with multiple compartments. Perfect for work or casual outings.",
        features: [
            "Genuine leather",
            "Multiple compartments",
            "Adjustable shoulder strap",
            "Magnetic closure",
            "Available in 3 colors"
        ],
        inStock: true,
        stockQuantity: 20
    },
    {
        id: 7,
        name: "Bluetooth Speaker",
        price: 59.99,
        category: "electronics",
        rating: 4.1,
        reviews: 78,
        image: "https://images.pexels.com/photos/374090/pexels-photo-374090.jpeg",
        images: [
            "https://images.pexels.com/photos/374090/pexels-photo-374090.jpeg",
            "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg"
        ],
        description: "Portable Bluetooth speaker with rich sound and long battery life.",
        features: [
            "Wireless Bluetooth 5.0",
            "12-hour battery life",
            "Water resistant",
            "Compact portable design",
            "Built-in microphone"
        ],
        inStock: true,
        stockQuantity: 35
    },
    {
        id: 8,
        name: "Yoga Mat Premium",
        price: 39.99,
        category: "sports",
        rating: 4.8,
        reviews: 234,
        image: "https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg",
        images: [
            "https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg",
            "https://images.pexels.com/photos/1472887/pexels-photo-1472887.jpeg"
        ],
        description: "Non-slip yoga mat with extra cushioning for comfortable practice.",
        features: [
            "Non-slip surface",
            "Extra thick padding",
            "Eco-friendly materials",
            "Easy to clean",
            "Includes carrying strap"
        ],
        inStock: true,
        stockQuantity: 60
    }
];

// Get product by ID
function getProductById(id) {
    return products.find(product => product.id === parseInt(id));
}

// Get products by category
function getProductsByCategory(category) {
    if (!category) return products;
    return products.filter(product => product.category === category);
}

// Search products
function searchProducts(query) {
    if (!query) return products;
    query = query.toLowerCase();
    return products.filter(product => 
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );
}

// Filter products
function filterProducts(filters) {
    let filtered = [...products];
    
    // Category filter
    if (filters.categories && filters.categories.length > 0) {
        filtered = filtered.filter(product => filters.categories.includes(product.category));
    }
    
    // Price range filter
    if (filters.minPrice !== undefined && filters.minPrice !== '') {
        filtered = filtered.filter(product => product.price >= parseFloat(filters.minPrice));
    }
    
    if (filters.maxPrice !== undefined && filters.maxPrice !== '') {
        filtered = filtered.filter(product => product.price <= parseFloat(filters.maxPrice));
    }
    
    // Rating filter
    if (filters.minRating !== undefined && filters.minRating !== '') {
        filtered = filtered.filter(product => product.rating >= parseFloat(filters.minRating));
    }
    
    return filtered;
}

// Sort products
function sortProducts(products, sortBy) {
    const sorted = [...products];
    
    switch (sortBy) {
        case 'name':
            return sorted.sort((a, b) => a.name.localeCompare(b.name));
        case 'price-low':
            return sorted.sort((a, b) => a.price - b.price);
        case 'price-high':
            return sorted.sort((a, b) => b.price - a.price);
        case 'rating':
            return sorted.sort((a, b) => b.rating - a.rating);
        default:
            return sorted;
    }
}

// Generate product card HTML
function createProductCard(product) {
    return `
        <div class="col-lg-4 col-md-6">
            <div class="card product-card h-100">
                <img src="${product.image}" class="card-img-top product-image" alt="${product.name}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text text-muted flex-grow-1">${product.description.substring(0, 100)}...</p>
                    <div class="mb-2">
                        <div class="product-rating">
                            ${generateStars(product.rating)}
                            <span class="text-muted ms-2">(${product.reviews} reviews)</span>
                        </div>
                    </div>
                    <div class="d-flex justify-content-between align-items-center">
                        <span class="product-price">$${product.price.toFixed(2)}</span>
                        <div class="btn-group">
                            <a href="product-detail.html?id=${product.id}" class="btn btn-outline-primary btn-sm">
                                <i class="fas fa-eye"></i>
                            </a>
                            <button class="btn btn-primary btn-sm add-to-cart" data-product-id="${product.id}">
                                <i class="fas fa-cart-plus"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Generate star rating HTML
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let starsHTML = '';
    
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        starsHTML += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<i class="far fa-star"></i>';
    }
    
    return starsHTML;
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}