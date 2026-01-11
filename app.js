// Render product grid on home
const grid = document.getElementById('products');
const q = document.getElementById('q');
const toast = document.getElementById('toast');

function render(products) {
  grid.innerHTML = products.map(p => `
    <article class="card">
      <img src="${p.image}" alt="${p.title}">
      <div class="card-body">
        <h3>${p.title}</h3>
        <p class="muted">⭐ ${p.rating}</p>
        <p class="price">₹${p.price}</p>
        <div style="display:flex; gap:.5rem;">
          <a class="btn" href="product.html?id=${p.id}">View</a>
          <button class="btn primary" data-id="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>
  `).join('');
  // attach add-to-cart
  grid.querySelectorAll('button[data-id]').forEach(btn => {
    btn.onclick = () => {
      Cart.add(Number(btn.dataset.id), 1);
      showToast('Added to cart');
    };
  });
}

function showToast(msg) {
  toast.textContent = msg;
  toast.hidden = false;
  setTimeout(()=> toast.hidden = true, 1500);
}

// Initial render
if (grid) render(PRODUCTS);

// Search
if (q) {
  q.addEventListener('input', () => {
    const term = q.value.trim().toLowerCase();
    const filtered = PRODUCTS.filter(p => p.title.toLowerCase().includes(term));
    render(filtered);
  });
}

// Cart modal logic
const modal = document.getElementById('cartModal');
const openBtn = document.getElementById('openCart');
const closeBtn = document.getElementById('closeCart');
const itemsEl = document.getElementById('cartItems');
const subtotalEl = document.getElementById('cartSubtotal');
const badge = document.getElementById('cartCount');

function renderCart() {
  const rows = Cart.list().map(({id, qty}) => {
    const p = PRODUCTS.find(x => x.id === id);
    return `
      <div class="line">
        <span>${p.title} × 
          <input type="number" min="1" value="${qty}" data-id="${id}" class="qty-input" style="width:6ch;">
        </span>
        <span>₹${(p.price * qty).toFixed(2)} 
          <button class="btn" data-remove="${id}" aria-label="Remove ${p.title}">Remove</button>
        </span>
      </div>
    `;
  }).join('') || '<p class="muted">Your cart is empty.</p>';
  itemsEl.innerHTML = rows;
  subtotalEl.textContent = '₹' + Cart.subtotal().toFixed(2);
  badge.textContent = Cart.count();

  itemsEl.querySelectorAll('.qty-input').forEach(inp => {
    inp.onchange = () => Cart.update(Number(inp.dataset.id), Number(inp.value));
  });
  itemsEl.querySelectorAll('button[data-remove]').forEach(btn => {
    btn.onclick = () => Cart.remove(Number(btn.dataset.remove));
  });
}

// Keep badge in sync
document.addEventListener('cart:updated', renderCart);

// Open/close modal
if (openBtn && modal) {
  openBtn.onclick = () => { renderCart(); modal.showModal(); };
}
if (closeBtn && modal) {
  closeBtn.onclick = () => modal.close();
}

// Initial badge state
if (badge) badge.textContent = Cart.count();