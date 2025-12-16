// Main JavaScript file for SRI SAI RAM MEDICALS

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Load categories on home page
    if (document.getElementById('categoriesGrid')) {
        loadCategories();
    }
    
    // Load medicines on catalog page
    if (document.getElementById('medicinesGrid')) {
        loadMedicines();
        setupFilters();
    }
    
    // Setup order form
    if (document.getElementById('orderForm')) {
        setupOrderForm();
    }
});

// API Base URL
const API_BASE = '/api';

// Load categories for home page
async function loadCategories() {
    try {
        const response = await fetch(`${API_BASE}/categories`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const categories = await response.json();
        
        const grid = document.getElementById('categoriesGrid');
        if (categories && categories.length > 0) {
            grid.innerHTML = categories.map(category => `
                <a href="/catalog?category=${encodeURIComponent(category.name)}" class="category-card">
                    <i class="fas ${getCategoryIcon(category.name)}"></i>
                    <h3>${category.name}</h3>
                    <p class="category-count">${category.count} items</p>
                </a>
            `).join('');
        } else {
            // Fallback to default categories if no data
            loadFallbackCategories();
        }
    } catch (error) {
        console.error('Error loading categories:', error);
        // Load fallback categories instead of showing error
        loadFallbackCategories();
    }
}

// Fallback categories when API is not available
function loadFallbackCategories() {
    const fallbackCategories = [
        { name: 'Tablets', count: 15 },
        { name: 'Syrups', count: 8 },
        { name: 'Injections', count: 5 },
        { name: 'Medical Devices', count: 12 },
        { name: 'Baby Care', count: 10 },
        { name: 'Personal Care', count: 18 }
    ];
    
    const grid = document.getElementById('categoriesGrid');
    grid.innerHTML = fallbackCategories.map(category => `
        <a href="/catalog?category=${encodeURIComponent(category.name)}" class="category-card">
            <i class="fas ${getCategoryIcon(category.name)}"></i>
            <h3>${category.name}</h3>
            <p class="category-count">${category.count} items</p>
        </a>
    `).join('');
}

// Get icon for category
function getCategoryIcon(category) {
    const icons = {
        'Tablets': 'fa-pills',
        'Syrups': 'fa-prescription-bottle',
        'Injections': 'fa-syringe',
        'Medical Devices': 'fa-stethoscope',
        'Baby Care': 'fa-baby',
        'Personal Care': 'fa-heart'
    };
    return icons[category] || 'fa-pills';
}

// Quick search functionality
function performQuickSearch() {
    const searchTerm = document.getElementById('quickSearch').value.trim();
    if (searchTerm) {
        window.location.href = `/catalog?search=${encodeURIComponent(searchTerm)}`;
    }
}

// Handle Enter key in search
document.addEventListener('keypress', function(e) {
    if (e.target.id === 'quickSearch' && e.key === 'Enter') {
        performQuickSearch();
    }
});

// Load medicines for catalog page
async function loadMedicines(filters = {}) {
    const grid = document.getElementById('medicinesGrid');
    if (!grid) return;
    
    grid.innerHTML = '<div class="loading"><i class="fas fa-spinner"></i> Loading medicines...</div>';
    
    try {
        const params = new URLSearchParams(filters);
        const response = await fetch(`${API_BASE}/medicines?${params}`);
        const medicines = await response.json();
        
        if (medicines.length === 0) {
            grid.innerHTML = '<div class="no-results">No medicines found matching your criteria.</div>';
            return;
        }
        
        grid.innerHTML = medicines.map(medicine => `
            <div class="medicine-card">
                <div class="medicine-image">
                    <i class="fas fa-pills"></i>
                </div>
                <div class="medicine-info">
                    <h3>${medicine.name}</h3>
                    <p class="brand">Brand: ${medicine.brand}</p>
                    <p class="category">${medicine.category}</p>
                    <div class="price-stock">
                        <span class="price">₹${medicine.price}</span>
                        <span class="stock ${medicine.stock > 0 ? 'in-stock' : 'out-stock'}">
                            ${medicine.stockStatus}
                        </span>
                    </div>
                    ${medicine.prescriptionRequired ? 
                        '<span class="prescription-required">Prescription Required</span>' : ''}
                    <button class="btn btn-primary add-to-order" 
                            data-medicine="${medicine.name}" 
                            data-price="${medicine.price}"
                            ${medicine.stock === 0 ? 'disabled' : ''}>
                        Add to Order
                    </button>
                </div>
            </div>
        `).join('');
        
        // Add event listeners to "Add to Order" buttons
        document.querySelectorAll('.add-to-order').forEach(button => {
            button.addEventListener('click', function() {
                const medicineName = this.dataset.medicine;
                const price = this.dataset.price;
                addToOrder(medicineName, price);
            });
        });
        
    } catch (error) {
        console.error('Error loading medicines:', error);
        grid.innerHTML = '<div class="error">Failed to load medicines. Please try again later.</div>';
    }
}

// Setup filters for catalog page
function setupFilters() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const sortFilter = document.getElementById('sortFilter');
    
    // Get URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    
    // Set initial values from URL
    if (urlParams.get('search')) {
        searchInput.value = urlParams.get('search');
    }
    if (urlParams.get('category')) {
        categoryFilter.value = urlParams.get('category');
    }
    
    // Apply filters
    function applyFilters() {
        const filters = {};
        
        if (searchInput.value.trim()) {
            filters.search = searchInput.value.trim();
        }
        if (categoryFilter.value && categoryFilter.value !== 'all') {
            filters.category = categoryFilter.value;
        }
        if (sortFilter.value) {
            filters.sort = sortFilter.value;
        }
        
        loadMedicines(filters);
    }
    
    // Event listeners
    searchInput.addEventListener('input', debounce(applyFilters, 500));
    categoryFilter.addEventListener('change', applyFilters);
    sortFilter.addEventListener('change', applyFilters);
    
    // Load categories for filter dropdown
    loadCategoriesForFilter();
    
    // Initial load
    applyFilters();
}

// Load categories for filter dropdown
async function loadCategoriesForFilter() {
    try {
        const response = await fetch(`${API_BASE}/categories`);
        const categories = await response.json();
        
        const select = document.getElementById('categoryFilter');
        if (select) {
            categories.forEach(category => {
                const option = document.createElement('option');
                option.value = category.name;
                option.textContent = `${category.name} (${category.count})`;
                select.appendChild(option);
            });
        }
    } catch (error) {
        console.error('Error loading categories for filter:', error);
    }
}

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Order management
let orderItems = JSON.parse(localStorage.getItem('orderItems') || '[]');

function addToOrder(medicineName, price) {
    const existingItem = orderItems.find(item => item.name === medicineName);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        orderItems.push({
            name: medicineName,
            price: parseFloat(price),
            quantity: 1
        });
    }
    
    localStorage.setItem('orderItems', JSON.stringify(orderItems));
    
    // Show success message
    showNotification(`${medicineName} added to order!`, 'success');
    
    // Update order count if on order page
    updateOrderDisplay();
}

function removeFromOrder(medicineName) {
    orderItems = orderItems.filter(item => item.name !== medicineName);
    localStorage.setItem('orderItems', JSON.stringify(orderItems));
    updateOrderDisplay();
}

function updateOrderDisplay() {
    const orderItemsContainer = document.getElementById('orderItems');
    if (!orderItemsContainer) return;
    
    if (orderItems.length === 0) {
        orderItemsContainer.innerHTML = '<p>No items in order. <a href="/catalog">Browse medicines</a></p>';
        return;
    }
    
    orderItemsContainer.innerHTML = orderItems.map(item => `
        <div class="order-item">
            <div class="item-info">
                <h4>${item.name}</h4>
                <p>₹${item.price} each</p>
            </div>
            <div class="item-controls">
                <button onclick="updateQuantity('${item.name}', -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity('${item.name}', 1)">+</button>
                <button onclick="removeFromOrder('${item.name}')" class="remove-btn">Remove</button>
            </div>
        </div>
    `).join('');
    
    // Update total
    const total = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalElement = document.getElementById('orderTotal');
    if (totalElement) {
        totalElement.textContent = `Total: ₹${total.toFixed(2)}`;
    }
}

function updateQuantity(medicineName, change) {
    const item = orderItems.find(item => item.name === medicineName);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromOrder(medicineName);
        } else {
            localStorage.setItem('orderItems', JSON.stringify(orderItems));
            updateOrderDisplay();
        }
    }
}

// Setup order form
function setupOrderForm() {
    updateOrderDisplay();
    
    const form = document.getElementById('orderForm');
    if (form) {
        form.addEventListener('submit', handleOrderSubmit);
    }
}

async function handleOrderSubmit(e) {
    e.preventDefault();
    
    if (orderItems.length === 0) {
        showNotification('Please add some medicines to your order first.', 'error');
        return;
    }
    
    const formData = new FormData(e.target);
    formData.append('medicines', JSON.stringify(orderItems));
    
    const submitButton = e.target.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = 'Submitting...';
    
    try {
        const response = await fetch(`${API_BASE}/orders`, {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        
        if (response.ok) {
            showNotification('Order submitted successfully! We will contact you soon.', 'success');
            e.target.reset();
            orderItems = [];
            localStorage.removeItem('orderItems');
            updateOrderDisplay();
        } else {
            throw new Error(result.error || 'Failed to submit order');
        }
    } catch (error) {
        console.error('Error submitting order:', error);
        showNotification('Failed to submit order. Please try again.', 'error');
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = 'Submit Order';
    }
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '5px',
        color: 'white',
        fontWeight: 'bold',
        zIndex: '10000',
        maxWidth: '300px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
    });
    
    // Set background color based on type
    const colors = {
        success: '#28a745',
        error: '#dc3545',
        info: '#17a2b8',
        warning: '#ffc107'
    };
    notification.style.backgroundColor = colors[type] || colors.info;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// GPS Location utilities
const GPS_COORDINATES = {
    latitude: 12.877926082239302,
    longitude: 78.19952910412,
    display: "12°52'40.5\"N 78°11'58.3\"E"
};

// Make GPS coordinates in footer clickable
document.addEventListener('DOMContentLoaded', function() {
    // Find GPS coordinates in footer and make them clickable
    const gpsElements = document.querySelectorAll('.footer-section p');
    gpsElements.forEach(element => {
        if (element.textContent.includes('GPS:')) {
            element.style.cursor = 'pointer';
            element.title = 'Click to open in Google Maps';
            element.addEventListener('click', function() {
                window.open(`https://www.google.com/maps?q=${GPS_COORDINATES.latitude},${GPS_COORDINATES.longitude}`, '_blank');
            });
        }
    });
});