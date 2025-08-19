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