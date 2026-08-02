// ---- Menu data ----
const menu = [
  { id: 1, name: "Pour Over", category: "Coffee", price: 4.50, desc: "Single origin, brewed fresh to order.", img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&q=80" },
  { id: 2, name: "Oat Milk Latte", category: "Coffee", price: 5.25, desc: "Double shot, steamed oat milk.", img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&q=80" },
  { id: 3, name: "Cold Brew", category: "Coffee", price: 4.75, desc: "Steeped 18 hours, served over ice.", img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&q=80" },
  { id: 4, name: "Matcha Latte", category: "Tea", price: 5.50, desc: "Ceremonial grade, whisked to order.", img: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=500&q=80" },
  { id: 5, name: "Chai Latte", category: "Tea", price: 5.00, desc: "House-spiced chai, steamed milk.", img: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=500&q=80" },
  { id: 6, name: "Almond Croissant", category: "Bakery", price: 4.25, desc: "Baked daily, filled with almond cream.", img: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=500&q=80" },
  { id: 7, name: "Sourdough Toast", category: "Bakery", price: 6.50, desc: "Whipped ricotta, honey drizzle.", img: "https://images.unsplash.com/photo-1541599468348-e96984315921?w=500&q=80" },
  { id: 8, name: "Banana Bread", category: "Bakery", price: 4.00, desc: "Moist, warm, served with butter.", img: "https://images.unsplash.com/photo-1606101273945-e9c92e0f9d1e?w=500&q=80" },
];

// ---- Render menu ----
const menuGrid = document.getElementById('menuGrid');
const tabs = document.querySelectorAll('.tab');

function renderMenu(category) {
  const items = category === 'All' ? menu : menu.filter(m => m.category === category);
  menuGrid.innerHTML = items.map(item => `
    <div class="menu-card">
      <img src="${item.img}" alt="${item.name}" loading="lazy" />
      <div class="menu-card-body">
        <div class="menu-card-top">
          <h3>${item.name}</h3>
          <span class="menu-price">$${item.price.toFixed(2)}</span>
        </div>
        <p>${item.desc}</p>
        <button class="add-btn" data-id="${item.id}">Add to order</button>
      </div>
    </div>
  `).join('');
}

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderMenu(tab.dataset.cat);
  });
});

renderMenu('All');

// ---- Cart ----
let cart = [];

const cartBtn = document.getElementById('cartBtn');
const cartClose = document.getElementById('cartClose');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartTotalEl = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');

function openCart() {
  cartDrawer.classList.add('open');
  cartOverlay.classList.add('open');
}
function closeCart() {
  cartDrawer.classList.remove('open');
  cartOverlay.classList.remove('open');
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

function addToCart(id) {
  const item = menu.find(m => m.id === Number(id));
  const existing = cart.find(c => c.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  renderCart();
  openCart();
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== Number(id));
  renderCart();
}

function renderCart() {
  const totalCount = cart.reduce((sum, c) => sum + c.qty, 0);
  cartCountEl.textContent = totalCount;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="cart-empty">Nothing in your order yet.</p>';
    checkoutBtn.disabled = true;
  } else {
    cartItemsEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}" />
        <div class="cart-item-info">
          <span class="name">${item.name}</span>
          <span class="qty">Qty ${item.qty}</span>
          <div class="cart-item-bottom">
            <span>$${(item.price * item.qty).toFixed(2)}</span>
            <button class="remove-btn" data-id="${item.id}">Remove</button>
          </div>
        </div>
      </div>
    `).join('');
    checkoutBtn.disabled = false;
  }

  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  cartTotalEl.textContent = `$${total.toFixed(2)}`;
}

// Event delegation for add/remove buttons (menu re-renders, so listen on parents)
menuGrid.addEventListener('click', (e) => {
  if (e.target.classList.contains('add-btn')) {
    addToCart(e.target.dataset.id);
  }
});

cartItemsEl.addEventListener('click', (e) => {
  if (e.target.classList.contains('remove-btn')) {
    removeFromCart(e.target.dataset.id);
  }
});

// ---- Mobile nav ----
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
navToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

// ---- Footer year ----
document.getElementById('year').textContent = new Date().getFullYear();

// ---- Contact form ----
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = contactForm.name.value.trim();
  if (!name) return;
  formStatus.textContent = `Thanks, ${name} — we'll get back to you soon.`;
  contactForm.reset();
});