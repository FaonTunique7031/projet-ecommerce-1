// Product listing page functionality
document.addEventListener('DOMContentLoaded', function() {
    let currentProducts = [...products];
    let currentPage = 1;
    const productsPerPage = 9;

    initializeFilters();
    loadProducts();
    setupEventListeners();
});

function initializeFilters() {
    // Check URL parameters for initial filters
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    const searchQuery = urlParams.get('search');

    if (category) {
        const categoryCheckbox = document.getElementById(category);
        if (categoryCheckbox) {
            categoryCheckbox.checked = true;
        }
    }

    if (searchQuery) {
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.value = searchQuery;
        }
    }
}

function loadProducts() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    const searchQuery = urlParams.get('search');
    
    let filteredProducts = [...products];
    
    // Apply URL-based filters
    if (category) {
        filteredProducts = getProductsByCategory(category);
    }
    
    if (searchQuery) {
        filteredProducts = searchProducts(searchQuery);
    }
    
    // Apply form filters
    const filters = getActiveFilters();
    filteredProducts = filterProducts({
        ...filters,
        categories: category ? [category] : filters.categories
    });
    
    // Apply sorting
    const sortBy = document.getElementById('sortSelect')?.value || 'name';
    filteredProducts = sortProducts(filteredProducts, sortBy);
    
    currentProducts = filteredProducts;
    displayProducts(currentProducts, currentPage);
    updateProductCount(currentProducts.length);
    setupPagination(currentProducts.length);
}

function getActiveFilters() {
    const categoryCheckboxes = document.querySelectorAll('.category-checkbox:checked');
    const categories = Array.from(categoryCheckboxes).map(cb => cb.value);
    
    return {
        categories: categories,
        minPrice: document.getElementById('minPrice')?.value || '',
        maxPrice: document.getElementById('maxPrice')?.value || '',
        minRating: document.getElementById('ratingFilter')?.value || ''
    };
}

function displayProducts(products, page) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    const startIndex = (page - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const paginatedProducts = products.slice(startIndex, endIndex);

    if (paginatedProducts.length === 0) {
        grid.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="fas fa-search fa-3x text-muted mb-3"></i>
                <h4>No products found</h4>
                <p class="text-muted">Try adjusting your filters or search terms.</p>
                <button class="btn btn-primary" id="clearAllFilters">Clear All Filters</button>
            </div>
        `;
        return;
    }

    grid.innerHTML = paginatedProducts.map(product => createProductCard(product)).join('');
    
    // Add animation to cards
    const cards = grid.querySelectorAll('.product-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('fade-in-up');
        }, index * 100);
    });
}

function updateProductCount(count) {
    const countElement = document.getElementById('productCount');
    if (countElement) {
        countElement.textContent = `Showing ${count} product${count !== 1 ? 's' : ''}`;
    }
}

function setupPagination(totalProducts) {
    const totalPages = Math.ceil(totalProducts / productsPerPage);
    const paginationContainer = document.getElementById('pagination');
    
    if (!paginationContainer || totalPages <= 1) {
        if (paginationContainer) paginationContainer.innerHTML = '';
        return;
    }

    let paginationHTML = '';
    
    // Previous button
    paginationHTML += `
        <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
            <a class="page-link" href="#" data-page="${currentPage - 1}">Previous</a>
        </li>
    `;
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
            paginationHTML += `
                <li class="page-item ${i === currentPage ? 'active' : ''}">
                    <a class="page-link" href="#" data-page="${i}">${i}</a>
                </li>
            `;
        } else if (i === currentPage - 3 || i === currentPage + 3) {
            paginationHTML += '<li class="page-item disabled"><span class="page-link">...</span></li>';
        }
    }
    
    // Next button
    paginationHTML += `
        <li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
            <a class="page-link" href="#" data-page="${currentPage + 1}">Next</a>
        </li>
    `;
    
    paginationContainer.innerHTML = paginationHTML;
}

function setupEventListeners() {
    // Filter controls
    const applyFiltersBtn = document.getElementById('applyFilters');
    const clearFiltersBtn = document.getElementById('clearFilters');
    const sortSelect = document.getElementById('sortSelect');
    const searchInput = document.getElementById('searchInput');

    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', () => {
            currentPage = 1;
            loadProducts();
        });
    }

    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', () => {
            // Clear all form inputs
            document.querySelectorAll('.category-checkbox').forEach(cb => cb.checked = false);
            document.getElementById('minPrice').value = '';
            document.getElementById('maxPrice').value = '';
            document.getElementById('ratingFilter').value = '';
            document.getElementById('searchInput').value = '';
            
            // Clear URL parameters
            window.history.replaceState({}, document.title, window.location.pathname);
            
            currentPage = 1;
            loadProducts();
        });
    }

    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            currentPage = 1;
            loadProducts();
        });
    }

    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                currentPage = 1;
                loadProducts();
            }
        });
    }

    // Pagination
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('page-link') && e.target.dataset.page) {
            e.preventDefault();
            const page = parseInt(e.target.dataset.page);
            if (page >= 1 && page <= Math.ceil(currentProducts.length / productsPerPage)) {
                currentPage = page;
                displayProducts(currentProducts, currentPage);
                setupPagination(currentProducts.length);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }
    });

    // Category filter from dropdown
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('category-filter')) {
            e.preventDefault();
            const category = e.target.dataset.category;
            window.location.href = `products.html?category=${category}`;
        }
    });

    // Clear all filters button (for no results page)
    document.addEventListener('click', (e) => {
        if (e.target.id === 'clearAllFilters') {
            window.location.href = 'products.html';
        }
    });
}