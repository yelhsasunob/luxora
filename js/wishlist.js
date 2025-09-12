// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
  // DOM Elements
  const wishlistContent = document.getElementById('wishlistContent');
  
  // Initialize wishlist
  initWishlist();
  
  function initWishlist() {
    renderWishlistItems();
    updateWishlistCount();
  }
  
  // Get wishlist from localStorage
  function getWishlist() {
    return JSON.parse(localStorage.getItem('luxoraWishlist')) || [];
  }
  
  // Save wishlist to localStorage
  function saveWishlist(wishlist) {
    localStorage.setItem('luxoraWishlist', JSON.stringify(wishlist));
    updateWishlistCount();
  }
  
  // Add item to wishlist
  function addToWishlist(product) {
    let wishlist = getWishlist();
    
    // Check if item already exists
    const existingItem = wishlist.find(item => item.id === product.id);
    if (existingItem) {
      showNotification('Item is already in your wishlist', 'info');
      return false;
    }
    
    // Add new item
    wishlist.push({
      ...product,
      dateAdded: new Date().toISOString()
    });
    
    saveWishlist(wishlist);
    showNotification('Item added to wishlist!', 'success');
    return true;
  }
  
  // Remove item from wishlist
  function removeFromWishlist(productId) {
    let wishlist = getWishlist();
    wishlist = wishlist.filter(item => item.id !== productId);
    saveWishlist(wishlist);
    showNotification('Item removed from wishlist', 'success');
    
    // If we're on the wishlist page, re-render
    if (wishlistContent) {
      renderWishlistItems();
    }
  }
  
  // Check if item is in wishlist
  function isInWishlist(productId) {
    const wishlist = getWishlist();
    return wishlist.some(item => item.id === productId);
  }
  
  // Update wishlist count in header
  function updateWishlistCount() {
    const wishlistCount = document.querySelector('.wishlist-count');
    if (wishlistCount) {
      const wishlist = getWishlist();
      wishlistCount.textContent = wishlist.length;
    }
  }
  
  // Render wishlist items
  function renderWishlistItems() {
    const wishlist = getWishlist();
    
    if (wishlist.length === 0) {
      wishlistContent.innerHTML = `
        <div class="empty-wishlist">
          <i class="fas fa-heart"></i>
          <h3>Your wishlist is empty</h3>
          <p>Save your favorite pieces by clicking the heart icon on any product.</p>
          <a href="index.html#products" class="btn">Start Shopping</a>
        </div>
      `;
      return;
    }
    
    wishlistContent.innerHTML = `
      <div class="wishlist-items">
        ${wishlist.map(item => `
          <div class="wishlist-item" data-id="${item.id}">
            <div class="wishlist-item-image">
              <img src="${item.image}" alt="${item.name}">
              <div class="wishlist-item-actions">
                <button class="wishlist-remove-btn" data-id="${item.id}">
                  <i class="fas fa-times"></i>
                </button>
              </div>
            </div>
            <div class="wishlist-item-info">
              <p class="wishlist-item-brand">${item.brand}</p>
              <h3 class="wishlist-item-name">${item.name}</p>
              <p class="wishlist-item-price">$${item.price.toLocaleString()}</p>
              <div class="wishlist-item-buttons">
                <button class="btn add-to-cart-btn" data-id="${item.id}" data-brand="${item.brand}" data-name="${item.name}" data-price="${item.price}" data-image="${item.image}">
                  <i class="fas fa-shopping-bag"></i> Add to Cart
                </button>
                <button class="btn btn-outline view-details-btn" data-id="${item.id}">
                  <i class="fas fa-eye"></i> View
                </button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    
    // Add event listeners
    addWishlistEventListeners();
  }
  
  // Add event listeners to wishlist items
  function addWishlistEventListeners() {
    // Remove from wishlist buttons
    document.querySelectorAll('.wishlist-remove-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        const productId = this.dataset.id;
        removeFromWishlist(productId);
      });
    });
    
    // Add to cart buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        const product = {
          id: this.dataset.id,
          brand: this.dataset.brand,
          name: this.dataset.name,
          price: parseFloat(this.dataset.price),
          image: this.dataset.image,
          quantity: 1
        };
        
        addToCart(product);
        showNotification('Item added to cart!', 'success');
      });
    });
    
    // View details buttons
    document.querySelectorAll('.view-details-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        const productId = this.dataset.id;
        // Navigate to product detail page
        showNotification(`Viewing product: ${productId}`, 'info');
        // window.location.href = `products/product-detail.html?id=${productId}`;
      });
    });
  }
  
  // Add to cart function
  function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('luxoraCart')) || [];
    
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push(product);
    }
    
    localStorage.setItem('luxoraCart', JSON.stringify(cart));
    updateCartCount();
  }
  
  // Update cart count
  function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
      const cart = JSON.parse(localStorage.getItem('luxoraCart')) || [];
      const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
      cartCount.textContent = totalItems;
    }
  }
  
  // Show notification
  function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    const styles = {
      success: {
        background: 'var(--accent)',
        color: 'var(--primary)'
      },
      error: {
        background: '#e74c3c',
        color: 'white'
      },
      info: {
        background: '#3498db',
        color: 'white'
      }
    };
    
    Object.assign(notification.style, {
      position: 'fixed',
      top: '20px',
      right: '20px',
      padding: '15px 25px',
      borderRadius: '3px',
      fontWeight: '600',
      zIndex: '1000',
      animation: 'fadeInUp 0.5s ease',
      ...styles[type]
    });
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.animation = 'fadeOut 0.5s ease';
      setTimeout(() => {
        if (notification.parentNode) {
          document.body.removeChild(notification);
        }
      }, 500);
    }, 3000);
  }
  
  // Make wishlist functions globally available
  window.luxoraWishlist = {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    getWishlist
  };
});