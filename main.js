console.log('✅ main.js loaded');
console.log('📦 Total products imported:', products.length);
console.log('📋 Products:', products);

function initNavigation() {
  const currentPage = window.location.pathname;
  const navLinks = document.querySelectorAll('nav a');
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    
    if (currentPage.includes('products.html') && link.href.includes('products.html')) {
      link.classList.add('active');
    } else if ((currentPage.includes('index.html') || currentPage.endsWith('/')) && link.href.includes('index.html')) {
      link.classList.add('active');
    }
  });
}

function generateStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  let starsHTML = '';
  
  for (let i = 0; i < fullStars; i++) {
    starsHTML += '★';
  }
  
  if (hasHalfStar) {
    starsHTML += '½';
  }
  
  return starsHTML;
}

function renderProducts() {
  const productsContainer = document.getElementById('products-container');
  
  console.log('🔍 Looking for container...', productsContainer);
  
  if (!productsContainer) {
    console.error('❌ ERROR: products-container NOT found!');
    return;
  }
  
  console.log('✅ Container found! Rendering', products.length, 'products...');
  
  productsContainer.innerHTML = '';
  
  products.forEach(product => {
    const discountedPrice = Math.round(product.originalPrice * (1 - product.discount / 100));
    
    const productCard = document.createElement('div');
    productCard.className = 'product-card';
    
    const starsHTML = generateStars(product.rating);
    
    productCard.innerHTML = `
      <div class="product-image-wrapper" style="background: linear-gradient(135deg, #ff006e 0%, #ffbe0b 50%, #00ff88 100%); display: flex; align-items: center; justify-content: center; position: relative;">
        <img src="${product.image}" alt="${product.name}" class="product-image" style="width: 100%; height: 100%; object-fit: cover;">
        <div style="position: absolute; font-size: 3rem; opacity: 0.3;">📦</div>
      </div>
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <div class="product-rating">
          <div class="stars">${starsHTML}</div>
          <span class="rating-value">${product.rating}</span>
        </div>
        <div class="discount-badge">${product.discount}% OFF</div>
        <div class="price-section">
          <div class="original-price">₹${product.originalPrice}</div>
          <div class="discounted-price">₹${discountedPrice}</div>
        </div>
        <button class="add-to-cart-btn" onclick="handleAddToCart('${product.name}')">Add to Cart</button>
      </div>
    `;
    
    productsContainer.appendChild(productCard);
  });
}

window.handleAddToCart = function(productName) {
  alert(`"${productName}" has been added to your cart!`);
};

document.addEventListener('DOMContentLoaded', () => {
  console.log('📄 DOMContentLoaded event fired');
  initNavigation();
  renderProducts();
  console.log('✨ Rendering complete!');
});
