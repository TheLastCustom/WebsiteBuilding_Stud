/* ==========================================
   MAIN JAVASCRIPT FILE
   ========================================== */

document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================================
    // GLOBAL VARIABLES & STATE
    // ==========================================
    
    let cart = [];
    let isFirstPurchase = true;
    let userLocation = 'Location not set';
    
    // DOM Elements
    const locationModal = document.getElementById('locationModal');
    const modalClose = document.getElementById('modalClose');
    const acceptLocationBtn = document.getElementById('acceptLocation');
    const changeLocationBtn = document.getElementById('changeLocation');
    const changeLocationForm = document.getElementById('changeLocationForm');
    const saveLocationBtn = document.getElementById('saveLocation');
    const customLocationInput = document.getElementById('customLocation');
    const detectedLocation = document.getElementById('detectedLocation');
    const menuLocationDisplay = document.getElementById('menuLocation');
    
    const slidingMenu = document.getElementById('slidingMenu');
    const menuOverlay = document.getElementById('menuOverlay');
    const slidingMenuClose = document.getElementById('slidingMenuClose');
    const menuToggle = document.getElementById('menuToggle');
    const burgerMenu = document.getElementById('burgerMenu');
    
    const slidingCart = document.getElementById('slidingCart');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartClose = document.getElementById('cartClose');
    const cartIcon = document.getElementById('cartIcon');
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const continueShoppingBtn = document.getElementById('continueShoppingBtn');
    
    const buyButtons = document.querySelectorAll('.buy-button');
    const toggleDescriptionBtns = document.querySelectorAll('.toggle-description-btn');
    
    
    // ==========================================
    // LOCATION MODAL FUNCTIONS
    // ==========================================
    
    // Show location modal on page load
    function initLocationModal() {
        setTimeout(() => {
            locationModal.classList.add('active');
            detectUserLocation();
        }, 1000);
    }
    
    // Simulate location detection
    function detectUserLocation() {
        const locationText = detectedLocation.querySelector('.location-text');
        
        // Simulate detection delay
        setTimeout(() => {
            // You can use a real geolocation API here
            const locations = [
                'New York, USA',
                'London, UK',
                'Tokyo, Japan',
                'Sydney, Australia',
                'Berlin, Germany'
            ];
            const randomLocation = locations[Math.floor(Math.random() * locations.length)];
            locationText.textContent = randomLocation;
            userLocation = randomLocation;
        }, 1500);
    }
    
    // Close modal
    function closeLocationModal() {
        locationModal.classList.remove('active');
    }
    
    // Accept location
    function acceptLocation() {
        menuLocationDisplay.textContent = userLocation;
        closeLocationModal();
        showToast('Location saved: ' + userLocation, 'success');
    }
    
    // Show change location form
    function showChangeLocationForm() {
        changeLocationForm.classList.add('active');
    }
    
    // Save custom location
    function saveCustomLocation() {
        const customLocation = customLocationInput.value.trim();
        if (customLocation) {
            userLocation = customLocation;
            menuLocationDisplay.textContent = userLocation;
            closeLocationModal();
            showToast('Location saved: ' + userLocation, 'success');
        } else {
            customLocationInput.style.borderColor = '#ff6b6b';
            setTimeout(() => {
                customLocationInput.style.borderColor = '';
            }, 2000);
        }
    }
    
    // Location Modal Event Listeners
    modalClose.addEventListener('click', closeLocationModal);
    acceptLocationBtn.addEventListener('click', acceptLocation);
    changeLocationBtn.addEventListener('click', showChangeLocationForm);
    saveLocationBtn.addEventListener('click', saveCustomLocation);
    
    customLocationInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            saveCustomLocation();
        }
    });
    
    // Initialize location modal
    initLocationModal();
    
    
    // ==========================================
    // SLIDING MENU FUNCTIONS
    // ==========================================
    
    function openMenu() {
        slidingMenu.classList.add('active');
        menuOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeMenu() {
        slidingMenu.classList.remove('active');
        menuOverlay.classList.remove('active');
        burgerMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // Menu Event Listeners
    menuToggle.addEventListener('click', openMenu);
    burgerMenu.addEventListener('click', function() {
        this.classList.toggle('active');
        if (this.classList.contains('active')) {
            openMenu();
        } else {
            closeMenu();
        }
    });
    slidingMenuClose.addEventListener('click', closeMenu);
    menuOverlay.addEventListener('click', closeMenu);
    
    
    // ==========================================
    // SLIDING CART FUNCTIONS
    // ==========================================
    
    function openCart() {
        slidingCart.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeCart() {
        slidingCart.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    function updateCartDisplay() {
        // Update cart count
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        // Animate cart count
        cartCount.classList.add('bump');
        setTimeout(() => cartCount.classList.remove('bump'), 300);
        
        // Update cart items display
        if (cart.length === 0) {
            cartEmpty.style.display = 'block';
            cartItems.innerHTML = '';
            cartItems.appendChild(cartEmpty);
        } else {
            cartEmpty.style.display = 'none';
            renderCartItems();
        }
        
        // Update total price
        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotalPrice.textContent = '$' + totalPrice.toFixed(2);
    }
    
    function renderCartItems() {
        // Keep the empty cart message element
        cartItems.innerHTML = '';
        cartItems.appendChild(cartEmpty);
        
        cart.forEach((item, index) => {
            const cartItemElement = document.createElement('div');
            cartItemElement.className = 'cart-item';
            cartItemElement.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn minus" data-index="${index}">−</button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn plus" data-index="${index}">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" data-index="${index}">🗑️</button>
            `;
            cartItems.insertBefore(cartItemElement, cartEmpty);
        });
        
        // Add event listeners to quantity buttons
        document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.dataset.index);
                decreaseQuantity(index);
            });
        });
        
        document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.dataset.index);
                increaseQuantity(index);
            });
        });
        
        document.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.dataset.index);
                removeFromCart(index);
            });
        });
    }
    
    function addToCart(productId, productName, productPrice, productImage) {
        // Check if item already exists in cart
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: productId,
                name: productName,
                price: parseFloat(productPrice),
                image: productImage,
                quantity: 1
            });
        }
        
        updateCartDisplay();
        
        // Show cart on first purchase
        if (isFirstPurchase) {
            isFirstPurchase = false;
            openCart();
        }
        
        showToast(productName + ' added to cart!', 'success');
    }
    
    function increaseQuantity(index) {
        cart[index].quantity += 1;
        updateCartDisplay();
    }
    
    function decreaseQuantity(index) {
        if (cart[index].quantity > 1) {
            cart[index].quantity -= 1;
        } else {
            removeFromCart(index);
            return;
        }
        updateCartDisplay();
    }
    
    function removeFromCart(index) {
        const removedItem = cart[index];
        cart.splice(index, 1);
        updateCartDisplay();
        showToast(removedItem.name + ' removed from cart', 'success');
    }
    
    // Cart Event Listeners
    cartIcon.addEventListener('click', openCart);
    cartClose.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);
    continueShoppingBtn.addEventListener('click', closeCart);
    
    checkoutBtn.addEventListener('click', function() {
        if (cart.length > 0) {
            showToast('Proceeding to checkout...', 'success');
            // Here you would redirect to checkout page
            // window.location.href = 'checkout.html';
        } else {
            showToast('Your cart is empty!', 'error');
        }
    });
    
    
    // ==========================================
    // BUY BUTTON FUNCTIONALITY
    // ==========================================
    
    buyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productId = productCard.dataset.productId;
            const productName = productCard.dataset.productName;
            const productPrice = productCard.dataset.productPrice;
            const productImage = productCard.dataset.productImage;
            
            // Add visual feedback
            this.classList.add('added');
            const originalText = this.textContent;
            this.textContent = 'Added! ✓';
            
            setTimeout(() => {
                this.classList.remove('added');
                this.textContent = originalText;
            }, 1000);
            
            addToCart(productId, productName, productPrice, productImage);
        });
    });
    
    
    // ==========================================
    // TOGGLE DESCRIPTION FUNCTIONALITY
    // ==========================================
    
    toggleDescriptionBtns.forEach(button => {
        button.addEventListener('click', function() {
            const productInfo = this.closest('.product-info');
            const descriptionFull = productInfo.querySelector('.product-description-full');
            
            if (descriptionFull.classList.contains('active')) {
                descriptionFull.classList.remove('active');
                this.textContent = 'Show Details ▼';
            } else {
                descriptionFull.classList.add('active');
                this.textContent = 'Hide Details ▲';
            }
        });
    });
    
    
    // ==========================================
    // TOAST NOTIFICATION FUNCTION
    // ==========================================
    
    function showToast(message, type = 'success') {
        // Remove existing toast
        const existingToast = document.querySelector('.toast-notification');
        if (existingToast) {
            existingToast.remove();
        }
        
        // Create new toast
        const toast = document.createElement('div');
        toast.className = `toast-notification ${type}`;
        toast.textContent = message;
        document.body.appendChild(toast);
        
        // Show toast
        setTimeout(() => toast.classList.add('show'), 100);
        
        // Hide toast after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
    
    
    // ==========================================
    // KEYBOARD NAVIGATION (ACCESSIBILITY)
    // ==========================================
    
    document.addEventListener('keydown', function(e) {
        // Close modals/menus on Escape key
        if (e.key === 'Escape') {
            if (locationModal.classList.contains('active')) {
                closeLocationModal();
            }
            if (slidingMenu.classList.contains('active')) {
                closeMenu();
            }
            if (slidingCart.classList.contains('active')) {
                closeCart();
            }
        }
    });
    
    
    // ==========================================
    // INITIALIZE
    // ==========================================
    
    updateCartDisplay();
    
});