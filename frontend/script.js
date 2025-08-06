// Products data (You can expand or replace images)
const products = [
  {
    id: 1,
    name: "Pure Organic Honey",
    description: "Raw, unfiltered honey from local farms.",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 2,
    name: "Natural Almonds",
    description: "Fresh and crunchy organic almonds.",
    price: 12.49,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 3,
    name: "Organic Dried Figs",
    description: "Sweet and chewy dried figs without preservatives.",
    price: 9.99,
    image: "https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 4,
    name: "Organic Walnuts",
    description: "Rich in nutrients, perfect for snacks and cooking.",
    price: 14.00,
    image: "https://images.unsplash.com/photo-1510626176961-4b56cfc2c7c2?auto=format&fit=crop&w=400&q=80"
  }
];

const productContainer = document.getElementById('product-container');
const cartCount = document.getElementById('cart-count');
const cartItemsList = document.getElementById('cart-items');
const clearCartBtn = document.getElementById('clear-cart-btn');
const cartDetailsSection = document.getElementById('cart-details');
const cartButton = document.getElementById('cart-button');
const burgerButton = document.getElementById('burger');
const navLinks = document.querySelector('.nav-links');

let cart = JSON.parse(localStorage.getItem('sanguCart')) || [];

// Render products dynamically
function renderProducts() {
  productContainer.innerHTML = '';
  products.forEach(product => {
    const productCard = document.createElement('article');
    productCard.classList.add('product-card');
    productCard.setAttribute('role', 'listitem');
    productCard.innerHTML = `
      <img src="${product.image}" alt="${product.name}" loading="lazy" />
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <p class="price">$${product.price.toFixed(2)}</p>
      <button aria-label="Add ${product.name} to cart" data-id="${product.id}">Add to Cart</button>
    `;
    productContainer.appendChild(productCard);
  });
}

// Update cart count in navbar
function updateCartCount() {
  cartCount.textContent = cart.length;
  cartButton.setAttribute('aria-label', `View shopping cart with ${cart.length} items`);
}

// Render cart details
function renderCart() {
  if (cart.length === 0) {
    cartItemsList.innerHTML = '<li>Your cart is empty</li>';
    cartDetailsSection.classList.add('hidden');
  } else {
    cartDetailsSection.classList.remove('hidden');
    cartItemsList.innerHTML = '';
    cart.forEach((item, index) => {
      const li = document.createElement('li');
      li.innerHTML = `
        <span>${item.name} - $${item.price.toFixed(2)}</span>
        <button aria-label="Remove ${item.name} from cart" data-index="${index}" class="remove-item">Remove</button>
      `;
      cartItemsList.appendChild(li);
    });
  }
}

// Add product to cart
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (product) {
    cart.push(product);
    localStorage.setItem('sanguCart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
  }
}

// Remove product from cart by index
function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem('sanguCart', JSON.stringify(cart));
  updateCartCount();
  renderCart();
}

// Clear entire cart
function clearCart() {
  cart = [];
  localStorage.setItem('sanguCart', JSON.stringify(cart));
  updateCartCount();
  renderCart();
}

// Toggle burger menu for mobile
function toggleMenu() {
  navLinks.classList.toggle('active');
  burgerButton.classList.toggle('toggle');
  const expanded = burgerButton.getAttribute('aria-expanded') === 'true';
  burgerButton.setAttribute('aria-expanded', !expanded);
  document.body.classList.toggle('menu-open');
}

// Contact form submit handling (basic)
function handleContactForm(event) {
  event.preventDefault();
  const form = event.target;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  const formMessage = form.querySelector('.form-message');

  if (!name || !email || !message) {
    formMessage.textContent = 'Please fill all fields.';
    formMessage.style.color = 'red';
    return;
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    formMessage.textContent = 'Please enter a valid email.';
    formMessage.style.color = 'red';
    return;
  }

  // Simulate form submission success
  formMessage.textContent = 'Thank you for contacting us! We will get back to you soon.';
  formMessage.style.color = 'green';
  form.reset();
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartCount();
  renderCart();

  // Add to cart buttons
  productContainer.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
      const id = parseInt(e.target.getAttribute('data-id'), 10);
      addToCart(id);
    }
  });

  // Remove item buttons in cart
  cartItemsList.addEventListener('click', (e) => {
    if (e.target.classList.contains('remove-item')) {
      const index = parseInt(e.target.getAttribute('data-index'), 10);
      removeFromCart(index);
    }
  });

  clearCartBtn.addEventListener('click', clearCart);

  cartButton.addEventListener('click', () => {
    cartDetailsSection.classList.toggle('hidden');
  });

  burgerButton.addEventListener('click', toggleMenu);

  // Contact form submission
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', handleContactForm);
});
