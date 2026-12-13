// --- 1. STATE MANAGEMENT ---
let cart = JSON.parse(localStorage.getItem('kicks-cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('kicks-user')) || null;
let users = JSON.parse(localStorage.getItem('kicks-users')) || [];
let orders = JSON.parse(localStorage.getItem('kicks-orders')) || [];
let currentCategory = 'all';

const FALLBACK_IMG = "https://placehold.co/600x600/1a1c20/d4af37?text=KICKS+Sneaker";

function handleImgError(img) {
    const src = img.src;
    if (src.endsWith('.jpg')) {
        img.src = src.replace('.jpg', '.avif');
    } else if (src.endsWith('.avif')) {
        img.src = src.replace('.avif', '.webp');
    } else if (src.endsWith('.webp')) {
        img.src = src.replace('.webp', '.png');
    } else {
        img.onerror = null;
        img.src = FALLBACK_IMG;
    }
}

// --- 2. NAVIGATION & AUTH TABS ---
function toggleMenu() {
    const nav = document.getElementById('nav-links');
    if (nav) nav.classList.toggle('active');
}

function switchAuth(type) {
    document.querySelectorAll('.auth-toggle span').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.auth-form').forEach(el => el.classList.remove('active'));

    const tab = document.getElementById(`tab-${type}`);
    const form = document.getElementById(`${type}-form`);
    if (tab) tab.classList.add('active');
    if (form) form.classList.add('active');
}

// --- 3. AUTHENTICATION FUNCTIONS ---
function register(name, email, pass) {
    if (users.find(u => u.email === email)) {
        showToast("Email already registered!");
        return false;
    }
    const newUser = { name, email, pass };
    users.push(newUser);
    localStorage.setItem('kicks-users', JSON.stringify(users));
    login(email, pass);
    return true;
}

function login(email, pass) {
    const user = users.find(u => u.email === email && u.pass === pass);
    if (user) {
        currentUser = user;
        localStorage.setItem('kicks-user', JSON.stringify(user));
        showToast(`Welcome back, ${user.name}!`);
        const redirectTarget = sessionStorage.getItem('kicks-redirect') || 'index.html';
        sessionStorage.removeItem('kicks-redirect');
        setTimeout(() => window.location.href = redirectTarget, 900);
        return true;
    } else {
        showToast("Invalid email or password");
        return false;
    }
}

function resetPassword(email, newPass) {
    const userIndex = users.findIndex(u => u.email === email);
    if (userIndex === -1) {
        showToast("No account found with that email.");
        return false;
    }
    users[userIndex].pass = newPass;
    localStorage.setItem('kicks-users', JSON.stringify(users));
    showToast("Password updated! You can now log in.");
    return true;
}

function logout() {
    currentUser = null;
    localStorage.removeItem('kicks-user');
    window.location.replace('login.html');
}

// --- 4. CART & ORDER LOGIC ---
function getCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const deliveryFee = cart.length === 0 ? 0 : (subtotal >= 150 ? 0 : 10);
    return {
        subtotal,
        deliveryFee,
        total: subtotal + deliveryFee
    };
}

function saveCart() {
    localStorage.setItem('kicks-cart', JSON.stringify(cart));
    updateCartCount();
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const sizeSelect = document.getElementById('size-select');
    const selectedSize = sizeSelect ? sizeSelect.value : null;
    const qtyInput = document.getElementById('qty-input');
    const selectedQty = qtyInput ? Math.max(1, parseInt(qtyInput.value, 10) || 1) : 1;

    if (sizeSelect && !selectedSize) {
        showToast("Please select a size first!");
        sizeSelect.style.border = "2px solid #ef4444";
        return;
    }

    const cartItem = cart.find(item => item.id === id && item.size === selectedSize);
    if (cartItem) {
        cartItem.qty += selectedQty;
    } else {
        cart.push({ ...product, size: selectedSize, qty: selectedQty });
    }

    saveCart();
    showToast(`Added ${selectedQty}x ${product.name} (Size ${selectedSize}) to cart`);
    if (sizeSelect) sizeSelect.style.border = "1px solid var(--ash-border)";
}

function removeFromCart(id, size) {
    cart = cart.filter(item => !(item.id === id && String(item.size) === String(size)));
    saveCart();
    renderCart();
}

function updateQuantity(id, size, change) {
    const item = cart.find(item => item.id === id && String(item.size) === String(size));
    if (item) {
        item.qty += change;
        if (item.qty <= 0) {
            removeFromCart(id, size);
        } else {
            saveCart();
            renderCart();
        }
    }
}

function placeOrder(shippingDetails) {
    if (!currentUser) {
        showToast("Please log in or sign up to complete your order");
        sessionStorage.setItem('kicks-redirect', 'checkout.html');
        setTimeout(() => window.location.href = 'login.html', 1200);
        return;
    }

    if (cart.length === 0) {
        showToast("Your cart is empty!");
        return;
    }

    const { total } = getCartTotals();

    const newOrder = {
        id: Date.now(),
        userEmail: currentUser.email,
        date: new Date().toLocaleDateString(),
        status: `Confirmed • ${shippingDetails.payment}`,
        total,
        items: [...cart],
        shipping: shippingDetails
    };

    orders.push(newOrder);
    localStorage.setItem('kicks-orders', JSON.stringify(orders));
    cart = [];
    saveCart();
    window.location.href = 'orders.html';
}

// --- 5. FILTERING, SEARCH & SORT LOGIC ---
function setCategory(category) {
    if (!document.getElementById('product-grid')) {
        window.location.href = `products.html?category=${encodeURIComponent(category)}`;
        return;
    }

    currentCategory = category;
    const brandDropdown = document.getElementById('brand-filter');
    if (brandDropdown) brandDropdown.value = 'all';

    const titleEl = document.querySelector('.page-title');
    if (titleEl) {
        titleEl.textContent = category === 'all' ? 'Shop All Sneakers' : `Shop ${category}'s Sneakers`;
    }

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.textContent.trim().toLowerCase() === category.toLowerCase()) {
            link.classList.add('active');
        }
    });

    applyFilters();
}

function applyFilters() {
    const brandDropdown = document.getElementById('brand-filter');
    const selectedBrand = brandDropdown ? brandDropdown.value : 'all';

    const searchInput = document.getElementById('search-input');
    const searchQuery = searchInput ? searchInput.value.trim().toLowerCase() : '';

    const sortDropdown = document.getElementById('sort-filter');
    const sortBy = sortDropdown ? sortDropdown.value : 'default';

    let filtered = products.filter(p => {
        const matchesBrand = (selectedBrand === "all" || p.brand === selectedBrand);
        const matchesCategory = (currentCategory === "all" || p.category === currentCategory);
        const matchesSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery) || p.brand.toLowerCase().includes(searchQuery);
        return matchesBrand && matchesCategory && matchesSearch;
    });

    if (sortBy === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name-asc') {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    renderProductGrid(filtered, 'product-grid');
}

// --- 6. UI RENDERING FUNCTIONS ---
function showToast(message) {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.textContent = message;
        toast.className = "show";
        setTimeout(() => { toast.className = ""; }, 3000);
    }
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.qty, 0);
    document.querySelectorAll('.cart-count').forEach(el => el.textContent = `(${count})`);
}

function updateAuthUI() {
    const authLink = document.getElementById('auth-link');
    if (authLink && currentUser) {
        authLink.textContent = "My Orders";
        authLink.href = "orders.html";

        if (!document.getElementById('nav-logout')) {
            const logoutLink = document.createElement('a');
            logoutLink.id = 'nav-logout';
            logoutLink.href = '#';
            logoutLink.textContent = `Log Out (${currentUser.name.split(' ')[0]})`;
            logoutLink.style.color = 'var(--gold)';
            logoutLink.onclick = (e) => {
                e.preventDefault();
                logout();
            };
            authLink.parentNode.appendChild(logoutLink);
        }
    }
}

function renderProductGrid(itemsToDisplay, targetId = 'product-grid') {
    const grid = document.getElementById(targetId);
    if (!grid) return;

    const resultsCount = document.getElementById('results-count');
    if (resultsCount && targetId === 'product-grid') {
        resultsCount.textContent = `Showing ${itemsToDisplay.length} product${itemsToDisplay.length === 1 ? '' : 's'}`;
    }

    if (itemsToDisplay.length === 0) {
        grid.innerHTML = "<p>No sneakers found matching your filters.</p>";
        return;
    }

    grid.innerHTML = itemsToDisplay.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" onerror="handleImgError(this)">
            <h3>${product.name}</h3>
            <p>${product.brand} - ${product.category}</p>
            <p class="price-tag">$${product.price}</p>
            <a href="product.html?id=${product.id}" class="btn">View Details</a>
        </div>
    `).join('');
}

function renderCart() {
    const container = document.getElementById('cart-items');
    if (!container) return;

    const { subtotal, deliveryFee, total } = getCartTotals();

    if (cart.length === 0) {
        container.innerHTML = "<p>Your cart is empty. <a href='products.html' class='inline-link'>Browse sneakers</a></p>";
        const subEl = document.getElementById('cart-subtotal');
        const shipEl = document.getElementById('cart-shipping');
        if (subEl) subEl.textContent = "0.00";
        if (shipEl) shipEl.textContent = "$0.00";
        document.getElementById('cart-total').textContent = "0.00";
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" onerror="handleImgError(this)">
            <div class="cart-info">
                <h3>${item.name}</h3>
                <p>Size: <strong>${item.size}</strong></p>
                <p>$${item.price} x ${item.qty} = <strong>$${(item.price * item.qty).toFixed(2)}</strong></p>
            </div>
            <div class="cart-controls">
                <button class="btn btn-outline" onclick="updateQuantity(${item.id}, '${item.size}', -1)">-</button>
                <span>${item.qty}</span>
                <button class="btn btn-outline" onclick="updateQuantity(${item.id}, '${item.size}', 1)">+</button>
                <button class="btn btn-danger" onclick="removeFromCart(${item.id}, '${item.size}')">Remove</button>
            </div>
        </div>
    `).join('');

    const subEl = document.getElementById('cart-subtotal');
    const shipEl = document.getElementById('cart-shipping');
    if (subEl) subEl.textContent = subtotal.toFixed(2);
    if (shipEl) shipEl.textContent = deliveryFee === 0 ? "FREE" : `$${deliveryFee.toFixed(2)}`;
    document.getElementById('cart-total').textContent = total.toFixed(2);
}

// --- 7. INITIALIZATION & EVENT LISTENERS ---
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    updateAuthUI();

    const params = new URLSearchParams(window.location.search);

    // 0. Home Page Featured Products
    if (document.getElementById('featured-grid')) {
        const featured = [products[0], products[5], products[9], products[22]];
        renderProductGrid(featured, 'featured-grid');
    }

    // 1. Product Grid Page
    if (document.getElementById('product-grid')) {
        const urlCategory = params.get('category') || 'all';
        const urlSearch = params.get('search');
        if (urlSearch && document.getElementById('search-input')) {
            document.getElementById('search-input').value = urlSearch;
        }
        setCategory(urlCategory);
    }

    // 2. Product Detail Page
    const detailContainer = document.getElementById('product-detail');
    if (detailContainer) {
        const id = parseInt(params.get('id'), 10);
        const product = products.find(p => p.id === id);
        if (product) {
            const imgEl = document.getElementById('detail-img');
            imgEl.onerror = () => handleImgError(imgEl);
            imgEl.src = product.image;
            imgEl.alt = product.name;
            const catEl = document.getElementById('detail-category');
            if (catEl) catEl.textContent = `${product.brand} • ${product.category}`;
            document.getElementById('detail-name').textContent = product.name;
            document.getElementById('detail-price').textContent = `$${product.price}`;
            document.getElementById('detail-desc').textContent = product.desc;
            document.getElementById('add-btn').onclick = () => addToCart(product.id);
        }
    }

    // 3. Checkout Page
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        const itemsList = document.getElementById('checkout-items-list');
        if (itemsList) {
            itemsList.innerHTML = cart.length
                ? cart.map(item => `
                    <div class="summary-row">
                        <span>${item.name} (Size ${item.size}) x${item.qty}</span>
                        <span>$${(item.price * item.qty).toFixed(2)}</span>
                    </div>
                `).join('')
                : "<p>No items in cart.</p>";
        }

        const { subtotal, deliveryFee, total } = getCartTotals();
        const subEl = document.getElementById('checkout-subtotal');
        const shipEl = document.getElementById('checkout-shipping');
        if (subEl) subEl.textContent = `$${subtotal.toFixed(2)}`;
        if (shipEl) shipEl.textContent = deliveryFee === 0 && cart.length > 0 ? "FREE" : `$${deliveryFee.toFixed(2)}`;
        document.getElementById('checkout-total').textContent = `$${total.toFixed(2)}`;

        if (currentUser) {
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            if (nameInput && !nameInput.value) nameInput.value = currentUser.name;
            if (emailInput && !emailInput.value) emailInput.value = currentUser.email;
        }

        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            placeOrder({
                name: document.getElementById('name').value.trim(),
                email: document.getElementById('email').value.trim(),
                phone: document.getElementById('phone').value.trim(),
                address: document.getElementById('address').value.trim(),
                payment: document.getElementById('payment-method').value
            });
        });
    }

    // 4. Cart Page
    if (document.getElementById('cart-items')) renderCart();

    // 5. Auth Forms
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            login(
                document.getElementById('login-email').value.trim(),
                document.getElementById('login-pass').value
            );
        });
    }

    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            register(
                document.getElementById('signup-name').value.trim(),
                document.getElementById('signup-email').value.trim(),
                document.getElementById('signup-pass').value
            );
        });
    }

    const resetForm = document.getElementById('reset-form');
    if (resetForm) {
        resetForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const success = resetPassword(
                document.getElementById('reset-email').value.trim(),
                document.getElementById('reset-pass').value
            );
            if (success) {
                switchAuth('login');
            }
        });
    }

    // 6. Orders Page
    const ordersList = document.getElementById('orders-list');
    if (ordersList && currentUser) {
        const myOrders = orders.filter(o => o.userEmail === currentUser.email).reverse();
        ordersList.innerHTML = myOrders.length ? myOrders.map(order => `
            <div class="order-card">
                <div class="order-header">
                    <div>
                        <strong>Order #${order.id}</strong><br>
                        <span class="order-meta">${order.date} • ${order.shipping?.address || ''}</span>
                    </div>
                    <div class="order-right">
                        <div class="order-status">${order.status}</div>
                        <strong>$${order.total.toFixed(2)}</strong>
                    </div>
                </div>
                <div class="order-items">
                    ${order.items.map(item => `<img src="${item.image}" onerror="handleImgError(this)" title="${item.name} (Size ${item.size}) x${item.qty}">`).join('')}
                </div>
            </div>
        `).join('') : "<p>No orders found yet.</p>";
    } else if (ordersList && !currentUser) {
        sessionStorage.setItem('kicks-redirect', 'orders.html');
        window.location.href = 'login.html';
    }
});
