const KEY = 'se-cart';

const Cart = {
  list() {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  },
  save(items) {
    localStorage.setItem(KEY, JSON.stringify(items));
    document.dispatchEvent(new CustomEvent('cart:updated'));
  },
  add(id, qty = 1) {
    const items = Cart.list();
    const row = items.find(i => i.id === id);
    if (row) row.qty += qty;
    else items.push({ id, qty });
    Cart.save(items);
  },
  remove(id) {
    Cart.save(Cart.list().filter(i => i.id !== id));
  },
  update(id, qty) {
    const items = Cart.list().map(i => i.id === id ? { ...i, qty } : i);
    Cart.save(items);
  },
  clear() { localStorage.removeItem(KEY); document.dispatchEvent(new CustomEvent('cart:updated')); },
  count() { return Cart.list().reduce((s,i)=>s+i.qty,0); },
  subtotal() {
    return Cart.list().reduce((s,i)=>{
      const p = PRODUCTS.find(x => x.id === i.id);
      return s + (p.price * i.qty);
    }, 0);
  }
};