// Product detail page functionality
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    if (productId) {
        loadProductDetail(productId);
        loadRelatedProducts(productId);
    } else {
        showError('Product not found');
    }
});

function loadProductDetail(productId) {
    const product = getProductById(productId);
    
    if (!product) {
        showError('Product not found');
        return;
    }

    // Update breadcrumb
    const breadcrumb = document.getElementById('productBreadcrumb');
    if (breadcrumb) {
        breadcrumb.textContent = product.name;
    }

    // Update page title
    document.title = `${product.name} - ShopHub`;

    const detailContainer = document.getElementById('productDetail');
    detailContainer.innerHTML = `
        <div class="col-lg-6">
            <div class="product-gallery">
                <img src="${product.image}" alt="${product.name}" class="img-fluid main-image mb-3" id="mainImage">
                <div class="thumbnail-gallery d-flex">
                    ${product.images.map((img, index) => `
                        <img src="${img}" alt="${product.name}" class="thumbnail ${index === 0 ? 'active' : ''}" 
                             onclick="changeMainImage('${img}', this)">
                    `).join('')}
                </div>
            </div>
        </div>
        <div class="col-lg-6">
            <div class="product-info">
                <h1 class="display-6 fw-bold mb-3">${product.name}</h1>
                <div class="product-rating mb-3">
                    ${generateStars(product.rating)}
                    <span class="text-muted ms-2">(${product.reviews} reviews)</span>
                </div>
                <div class="product-price mb-4">
                    <span class="h2 text-primary fw-bold">$${product.price.toFixed(2)}</span>
                </div>
                <div class="product-description mb-4">
                    <p class="lead">${product.description}</p>
                </div>
                
                <div class="product-features mb-4">
                    <h5>Key Features:</h5>
                    <ul class="list-unstyled">
                        ${product.features.map(feature => `
                            <li class="mb-2">
                                <i class="fas fa-check text-success me-2"></i>
                                ${feature}
                            </li>
                        `).join('')}
                    </ul>
                </div>

                <div class="product-stock mb-4">
                    ${product.inStock ? 
                        `<div class="text-success">
                            <i class="fas fa-check-circle me-2"></i>
                            In Stock (${product.stockQuantity} available)
                        </div>` :
                        `<div class="text-danger">
                            <i class="fas fa-times-circle me-2"></i>
                            Out of Stock
                        </div>`
                    }
                </div>

                <div class="product-actions">
                    <div class="d-flex align-items-center gap-3 mb-3">
                        <label for="quantity" class="form-label mb-0">Quantity:</label>
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="changeQuantity(-1)">-</button>
                            <input type="number" id="quantity" class="form-control text-center" value="1" min="1" max="${product.stockQuantity}" style="width: 80px;">
                            <button class="quantity-btn" onclick="changeQuantity(1)">+</button>
                        </div>
                    </div>
                    
                    <div class="d-flex gap-3">
                        <button class="btn btn-primary btn-lg flex-grow-1 add-to-cart" 
                                data-product-id="${product.id}" 
                                ${!product.inStock ? 'disabled' : ''}>
                            <i class="fas fa-cart-plus me-2"></i>
                            ${product.inStock ? 'Add to Cart' : 'Out of Stock'}
                        </button>
                        <button class="btn btn-outline-primary btn-lg" onclick="addToWishlist(${product.id})">
                            <i class="far fa-heart"></i>
                        </button>
                    </div>
                </div>

                <div class="product-meta mt-4">
                    <small class="text-muted">
                        Category: <a href="products.html?category=${product.category}" class="text-decoration-none">${product.category}</a>
                    </small>
                </div>
            </div>
        </div>
    `;

    // Setup quantity change for add to cart
    const addToCartBtn = detailContainer.querySelector('.add-to-cart');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            const quantity = parseInt(document.getElementById('quantity').value);
            cart.addItem(product.id, quantity);
        });
    }
}

function changeMainImage(imageSrc, thumbnail) {
    const mainImage = document.getElementById('mainImage');
    if (mainImage) {
        mainImage.src = imageSrc;
    }
    
    // Update active thumbnail
    document.querySelectorAll('.thumbnail').forEach(thumb => thumb.classList.remove('active'));
    thumbnail.classList.add('active');
}

function changeQuantity(delta) {
    const quantityInput = document.getElementById('quantity');
    if (!quantityInput) return;
    
    const currentValue = parseInt(quantityInput.value);
    const newValue = Math.max(1, Math.min(currentValue + delta, parseInt(quantityInput.max)));
    quantityInput.value = newValue;
}

function addToWishlist(productId) {
    // Simulate wishlist functionality
    showNotification('Product added to wishlist!', 'success');
}

function loadRelatedProducts(currentProductId) {
    const relatedContainer = document.getElementById('relatedProducts');
    if (!relatedContainer) return;

    const currentProduct = getProductById(currentProductId);
    if (!currentProduct) return;

    // Get products from same category, excluding current product
    const related = products
        .filter(p => p.category === currentProduct.category && p.id !== currentProductId)
        .slice(0, 3);

    if (related.length === 0) {
        relatedContainer.innerHTML = '<p class="text-muted">No related products found.</p>';
        return;
    }

    relatedContainer.innerHTML = related.map(product => createProductCard(product)).join('');
}

function showError(message) {
    const detailContainer = document.getElementById('productDetail');
    if (detailContainer) {
        detailContainer.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="fas fa-exclamation-triangle fa-3x text-warning mb-3"></i>
                <h3>${message}</h3>
                <p class="text-muted">The product you're looking for doesn't exist.</p>
                <a href="products.html" class="btn btn-primary">Browse All Products</a>
            </div>
        `;
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} position-fixed`;
    notification.style.cssText = 'top: 100px; right: 20px; z-index: 9999; max-width: 350px;';
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'} me-2"></i>
        ${message}
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}