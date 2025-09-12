// Initialize cart count from localStorage or set to 0
function initializeCart() {
  const cartCount = document.querySelector('.cart-count');
  if (cartCount) {
    let count = localStorage.getItem('cartCount') || 0;
    cartCount.textContent = count;
  }
}

// Update cart count and save to localStorage
function updateCartCount() {
  const cartCount = document.querySelector('.cart-count');
  if (cartCount) {
    let currentCount = parseInt(cartCount.textContent) || 0;
    currentCount += 1;
    cartCount.textContent = currentCount;
    localStorage.setItem('cartCount', currentCount);
  }
}

// Sticky header
window.addEventListener('scroll', function() {
  const header = document.querySelector('header');
  if (header) {
    header.classList.toggle('scrolled', window.scrollY > 50);
  }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// Product tabs
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove active class from all buttons and contents
    tabBtns.forEach(b => b.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));
    
    // Add active class to clicked button
    btn.classList.add('active');
    
    // Show corresponding content
    const tabId = btn.getAttribute('data-tab');
    const tabContent = document.getElementById(tabId);
    if (tabContent) {
      tabContent.classList.add('active');
    }
  });
});

// Contact form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Simple form validation
    if (name && email && subject && message) {
      // Here you would normally send the form data to a server
      alert(`Thank you, ${name}! Your message has been sent. We'll contact you soon.`);
      this.reset();
    } else {
      alert('Please fill in all fields.');
    }
  });
}

// Add to cart functionality
document.querySelectorAll('.action-btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    e.preventDefault();
    
    if (this.querySelector('.fa-shopping-bag')) {
      // Update cart count
      updateCartCount();
      
      // Show notification
      const notification = document.createElement('div');
      notification.className = 'notification';
      notification.textContent = 'Item added to cart!';
      notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: var(--accent);
        color: var(--primary);
        padding: 15px 25px;
        border-radius: 3px;
        font-weight: 600;
        z-index: 1000;
        animation: fadeInUp 0.5s ease;
      `;
      document.body.appendChild(notification);
      
      // Remove notification after 3 seconds
      setTimeout(() => {
        notification.style.animation = 'fadeOut 0.5s ease';
        setTimeout(() => {
          if (notification.parentNode) {
            document.body.removeChild(notification);
          }
        }, 500);
      }, 3000);
    }
  });
});

// Initialize cart when page loads
document.addEventListener('DOMContentLoaded', function() {
  initializeCart();
});

// Product database (in a real app, this would come from an API)
const products = [
  // Rings
  { id: 'tiffany-setting', name: 'Tiffany Setting', brand: 'Tiffany & Co.', category: 'rings', price: 8500, image: '../media/tiffany-setting.jpg' },
  { id: 'cartier-solitaire', name: 'Cartier Solitaire 1895', brand: 'Cartier', category: 'rings', price: 12300, image: '../media/cartier-solitaire.jpg' },
  { id: 'swarovski-halo', name: 'Crystal Halo Ring', brand: 'Swarovski', category: 'rings', price: 450, image: '../media/swarovski-halo.jpg' },
  { id: 'tiffany-classic', name: 'Tiffany Classic', brand: 'Tiffany & Co.', category: 'rings', price: 6200, image: '../media/tiffany-classic.jpg' },
  { id: 'cartier-juste-un-clou', name: 'Juste un Clou Ring', brand: 'Cartier', category: 'rings', price: 7800, image: '../media/cartier-juste-un-clou.jpg' },
  
  // Bracelets
  { id: 'cartier-love', name: 'Love Bracelet', brand: 'Cartier', category: 'bracelets', price: 6900, image: '../media/cartier-love-bracelet.jpg' },
  { id: 'tiffany-t-square', name: 'T Square Bracelet', brand: 'Tiffany & Co.', category: 'bracelets', price: 3500, image: '../media/tiffany-t-square-bracelet.jpg' },
  { id: 'swarovski-tennis', name: 'Tennis Crystal Bracelet', brand: 'Swarovski', category: 'bracelets', price: 380, image: '../media/swarovski-tennis-bracelet.jpg' },
  
  // Necklaces
  { id: 'tiffany-heart', name: 'Heart Tag Pendant', brand: 'Tiffany & Co.', category: 'necklaces', price: 450, image: '../media/tiffany-heart-tag-pendant.jpg' },
  { id: 'cartier-amulette', name: 'Amulette de Cartier', brand: 'Cartier', category: 'necklaces', price: 3800, image: '../media/cartier-amulette-de-cartier.jpg' },
  { id: 'cartier-panthere', name: 'Panthère Necklace', brand: 'Cartier', category: 'necklaces', price: 28500, image: '../media/cartier-panthere-necklace.jpg' }
];

// Search functionality
document.addEventListener('DOMContentLoaded', function() {
  // Search overlay elements
  const searchOverlay = document.getElementById('searchOverlay');
  const closeSearch = document.getElementById('closeSearch');
  const searchInput = document.getElementById('searchInput');
  const searchButton = document.getElementById('searchButton');
  const searchResultsContainer = document.getElementById('searchResultsContainer');
  const searchLoading = document.getElementById('searchLoading');
  const noSearchResults = document.getElementById('noSearchResults');

  // Header search buttons
  const headerSearchButtons = document.querySelectorAll('.nav-icons .fa-search').forEach(icon => {
    icon.parentElement.addEventListener('click', function(e) {
      e.preventDefault();
      openSearchOverlay();
    });
  });

  // Open search overlay
  function openSearchOverlay() {
    searchOverlay.classList.add('active');
    searchInput.focus();
    document.body.style.overflow = 'hidden';
  }

  // Close search overlay
  function closeSearchOverlay() {
    searchOverlay.classList.remove('active');
    searchInput.value = '';
    searchResultsContainer.innerHTML = '';
    noSearchResults.style.display = 'none';
    document.body.style.overflow = '';
  }

  // Event listeners
  closeSearch.addEventListener('click', closeSearchOverlay);

  searchOverlay.addEventListener('click', function(e) {
    if (e.target === searchOverlay) {
      closeSearchOverlay();
    }
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
      closeSearchOverlay();
    }
  });

  // Search functionality
  function performSearch() {
    const query = searchInput.value.trim().toLowerCase();
    
    if (query.length === 0) {
      searchResultsContainer.innerHTML = '';
      noSearchResults.style.display = 'none';
      return;
    }

    // Show loading
    searchLoading.style.display = 'block';
    searchResultsContainer.innerHTML = '';
    noSearchResults.style.display = 'none';

    // Simulate search delay
    setTimeout(() => {
      searchLoading.style.display = 'none';
      
      // Filter products
      const filteredProducts = products.filter(product => {
        return product.name.toLowerCase().includes(query) ||
               product.brand.toLowerCase().includes(query) ||
               product.category.toLowerCase().includes(query);
      });

      if (filteredProducts.length === 0) {
        noSearchResults.style.display = 'block';
      } else {
        displaySearchResults(filteredProducts);
      }
    }, 300);
  }

  // Display search results
  function displaySearchResults(results) {
    searchResultsContainer.innerHTML = results.map(product => `
      <div class="search-result-item" data-id="${product.id}">
        <div class="search-result-image">
          <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="search-result-info">
          <div class="search-result-brand">${product.brand}</div>
          <div class="search-result-name">${product.name}</div>
          <div class="search-result-price">$${product.price.toLocaleString()}</div>
          <div class="search-result-category">${product.category}</div>
        </div>
      </div>
    `).join('');

    // Add click event listeners to results
    document.querySelectorAll('.search-result-item').forEach(item => {
      item.addEventListener('click', function() {
        const productId = this.dataset.id;
        closeSearchOverlay();
        
        // Navigate to product detail page
        // In a real app, you would have a product detail page for each product
        // For now, we'll show a notification
        showNotification(`Viewing product: ${productId}`, 'info');
        
        // Uncomment the line below when you have product detail pages
        // window.location.href = `products/product-detail.html?id=${productId}`;
      });
    });
  }

  // Search input event listeners
  searchInput.addEventListener('input', debounce(performSearch, 300));
  searchButton.addEventListener('click', performSearch);
  searchInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      performSearch();
    }
  });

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

  // Show notification
  function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    const styles = {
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
      zIndex: '3000',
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
});

// User Menu Functionality
document.addEventListener('DOMContentLoaded', function() {
  const userMenuToggle = document.getElementById('userMenuToggle');
  const userDropdown = document.getElementById('userDropdown');
  
  // Toggle user dropdown
  userMenuToggle.addEventListener('click', function(e) {
    e.stopPropagation();
    userDropdown.classList.toggle('active');
    
    // Close other dropdowns if any
    closeOtherDropdowns();
  });
  
  // Close dropdown when clicking outside
  document.addEventListener('click', function() {
    userDropdown.classList.remove('active');
  });
  
  // Prevent dropdown from closing when clicking inside
  userDropdown.addEventListener('click', function(e) {
    e.stopPropagation();
  });
  
  // Close other dropdowns (for future use with other dropdowns)
  function closeOtherDropdowns() {
    // Add other dropdown closing logic here if needed
  }
  
  // Check user login state and update dropdown
  updateUserDropdown();
  
  // Function to update user dropdown based on login state
  function updateUserDropdown() {
    const isLoggedIn = checkUserLoginStatus();
    
    if (isLoggedIn) {
      const user = getUserData();
      showLoggedInDropdown(user);
    } else {
      showGuestDropdown();
    }
  }
  
  // Check if user is logged in
  function checkUserLoginStatus() {
    // For now, we'll use localStorage to simulate login state
    // In a real app, you would check with Supabase auth
    return localStorage.getItem('luxoraUserLoggedIn') === 'true';
  }
  
  // Get user data
  function getUserData() {
    // Get user data from localStorage
    const userData = localStorage.getItem('luxoraUser');
    return userData ? JSON.parse(userData) : null;
  }
  
  // Show dropdown for logged-in user
  function showLoggedInDropdown(user) {
    userDropdown.innerHTML = `
      <div class="user-dropdown-header">
        <h4>Welcome back!</h4>
        <p>${user.name || user.email}</p>
      </div>
      <div class="user-dropdown-menu">
        <a href="profile.html" class="user-dropdown-item">
          <i class="fas fa-user"></i> My Profile
        </a>
        <a href="order-history.html" class="user-dropdown-item">
          <i class="fas fa-shopping-bag"></i> Order History
        </a>
        <a href="#" class="user-dropdown-item">
          <i class="fas fa-heart"></i> Wishlist
        </a>
        <a href="#" class="user-dropdown-item">
          <i class="fas fa-cog"></i> Settings
        </a>
      </div>
      <div class="user-dropdown-divider"></div>
      <div class="user-dropdown-footer">
        <a href="#" class="user-dropdown-item" id="logoutBtn">
          <i class="fas fa-sign-out-alt"></i> Logout
        </a>
      </div>
    `;
    
    // Add logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function(e) {
        e.preventDefault();
        logoutUser();
      });
    }
  }
  
  // Show dropdown for guest user
  function showGuestDropdown() {
    userDropdown.innerHTML = `
      <div class="guest-welcome">
        Welcome to Luxora
      </div>
      <div class="auth-buttons">
        <a href="login.html" class="btn">Login</a>
        <a href="register.html" class="btn btn-outline">Register</a>
      </div>
      <div class="user-dropdown-divider"></div>
      <div class="user-dropdown-menu">
        <a href="order-history.html" class="user-dropdown-item">
          <i class="fas fa-truck"></i> Track Order
        </a>
        <a href="#" class="user-dropdown-item">
          <i class="fas fa-question-circle"></i> Help Center
        </a>
      </div>
    `;
  }
  
  // Logout user
  function logoutUser() {
    // Clear user data from localStorage
    localStorage.removeItem('luxoraUserLoggedIn');
    localStorage.removeItem('luxoraUser');
    localStorage.removeItem('luxoraCart'); // Optional: clear cart too
    
    // Show notification
    showNotification('You have been logged out successfully', 'success');
    
    // Close dropdown
    userDropdown.classList.remove('active');
    
    // Update dropdown
    setTimeout(() => {
      updateUserDropdown();
    }, 500);
    
    // Redirect to home page after a short delay
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1500);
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
  
  // Simulate login for testing (remove this in production)
  // You can call this function from browser console to test the logged-in state
  window.simulateLogin = function() {
    const mockUser = {
      id: 'user123',
      name: 'John Doe',
      email: 'john@example.com'
    };
    
    localStorage.setItem('luxoraUserLoggedIn', 'true');
    localStorage.setItem('luxoraUser', JSON.stringify(mockUser));
    
    showNotification('Logged in successfully!', 'success');
    updateUserDropdown();
  };
  
  // Simulate logout for testing
  window.simulateLogout = function() {
    logoutUser();
  };
});

// Wishlist functionality for product cards
document.addEventListener('DOMContentLoaded', function() {
  // Handle wishlist buttons on product cards
  document.addEventListener('click', function(e) {
    if (e.target.closest('.action-btn') && e.target.closest('.action-btn').querySelector('.fa-heart')) {
      e.preventDefault();
      const btn = e.target.closest('.action-btn');
      const productCard = btn.closest('.product-card');
      
      if (productCard) {
        const product = {
          id: productCard.querySelector('.add-to-cart-btn')?.dataset.id || 'product-' + Date.now(),
          brand: productCard.querySelector('.product-brand')?.textContent || 'Brand',
          name: productCard.querySelector('.product-name')?.textContent || 'Product Name',
          price: parseFloat(productCard.querySelector('.product-price')?.textContent.replace('$', '').replace(',', '')) || 0,
          image: productCard.querySelector('.product-image img')?.src || '../media/default.jpg'
        };
        
        toggleWishlist(btn, product);
      }
    }
  });
  
  // Toggle wishlist item
  function toggleWishlist(button, product) {
    if (window.luxoraWishlist) {
      if (window.luxoraWishlist.isInWishlist(product.id)) {
        window.luxoraWishlist.removeFromWishlist(product.id);
        button.classList.remove('active');
      } else {
        if (window.luxoraWishlist.addToWishlist(product)) {
          button.classList.add('active');
        }
      }
    }
  }
  
  // Update wishlist button states on page load
  function updateWishlistButtonStates() {
    if (window.luxoraWishlist) {
      document.querySelectorAll('.action-btn').forEach(btn => {
        if (btn.querySelector('.fa-heart')) {
          const productCard = btn.closest('.product-card');
          if (productCard) {
            const productId = productCard.querySelector('.add-to-cart-btn')?.dataset.id || 'product-' + Date.now();
            if (window.luxoraWishlist.isInWishlist(productId)) {
              btn.classList.add('active');
            }
          }
        }
      });
    }
  }
  
  // Initialize wishlist button states
  setTimeout(updateWishlistButtonStates, 100);
});