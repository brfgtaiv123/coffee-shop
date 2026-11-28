// รายการสินค้า (แก้ชื่อ ราคา หรือเพิ่มเมนูได้ที่นี่)
const products = [
  { id: 'americano', icon: '☕', name: 'อเมริกาโน่',  price: 45 },
  { id: 'latte',     icon: '🥛', name: 'ลาเต้',       price: 55 },
  { id: 'mocha',     icon: '🍫', name: 'มอคค่า',      price: 60 },
  { id: 'thaitea',   icon: '🧋', name: 'ชาไทย',       price: 40 },
  { id: 'matcha',    icon: '🍵', name: 'มัทฉะลาเต้',  price: 65 },
  { id: 'croissant', icon: '🥐', name: 'ครัวซองต์',   price: 50 }
];

// ตะกร้าเก็บไว้ในเบราว์เซอร์ของคนที่เปิดเว็บ
let cart = {};
try { cart = JSON.parse(localStorage.getItem('cart')) || {}; } catch (e) {}

function save() {
  try { localStorage.setItem('cart', JSON.stringify(cart)); } catch (e) {}
  const total = products.reduce((sum, p) => sum + (cart[p.id] || 0), 0);
  document.getElementById('count').textContent = total;
}

// สร้าง element พร้อมข้อความ
function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function change(id, amount) {
  cart[id] = Math.max(0, (cart[id] || 0) + amount);
  if (cart[id] === 0) delete cart[id];
  save();
}

// หน้าเมนู
const menu = document.getElementById('menu');
if (menu) {
  products.forEach(p => {
    const card = el('div', '', 'card');
    const button = el('button', 'ใส่ตะกร้า', 'button');
    button.addEventListener('click', () => {
      change(p.id, 1);
      document.getElementById('message').textContent = 'เพิ่ม' + p.name + 'ลงตะกร้าแล้ว';
    });
    card.append(el('div', p.icon, 'icon'), el('h2', p.name), el('p', '฿' + p.price), button);
    menu.append(card);
  });
}

// หน้าตะกร้า
const cartBox = document.getElementById('cart');
const form = document.getElementById('order');

function showCart() {
  cartBox.replaceChildren();
  const items = products.filter(p => cart[p.id]);
  form.hidden = items.length === 0;

  if (items.length === 0) {
    const link = el('a', 'ไปเลือกเมนู', 'button');
    link.href = 'menu.html';
    cartBox.append(el('p', 'ตะกร้ายังว่างอยู่'), link);
    return;
  }

  let total = 0;
  items.forEach(p => {
    total += p.price * cart[p.id];
    const row = el('div', '', 'row');
    const minus = el('button', '−');
    const plus = el('button', '+');
    minus.setAttribute('aria-label', 'ลด' + p.name);
    plus.setAttribute('aria-label', 'เพิ่ม' + p.name);
    minus.addEventListener('click', () => { change(p.id, -1); showCart(); });
    plus.addEventListener('click', () => { change(p.id, 1); showCart(); });
    row.append(el('span', p.icon + ' ' + p.name, 'name'), minus, el('b', String(cart[p.id])), plus,
               el('span', '฿' + p.price * cart[p.id], 'price'));
    cartBox.append(row);
  });
  cartBox.append(el('h2', 'รวม ฿' + total));
}

if (cartBox) {
  showCart();
  form.addEventListener('submit', event => {
    event.preventDefault();
    const name = document.getElementById('nickname').value.trim();
    if (!name) return;
    cart = {};
    save();
    form.hidden = true;
    const home = el('a', 'กลับหน้าแรก', 'button');
    home.href = 'index.html';
    cartBox.replaceChildren(
      el('h2', '✅ สั่งซื้อจำลองสำเร็จ'),
      el('p', 'ขอบคุณครับคุณ ' + name + ' (ออเดอร์นี้ไม่ได้ถูกส่งไปที่ร้านจริง)'),
      home
    );
  });
}

save();
