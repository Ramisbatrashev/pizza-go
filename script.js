const pizzas = [
  { id: 1, name: "Маргарита", category: "classic", price: 450, rating: 4.8, desc: "Томат, моцарелла, базилик", img: "img/1.jpg" },
  { id: 2, name: "Пепперони", category: "meat", price: 550, rating: 4.9, desc: "Острая салями, моцарелла", img: "img/2.jpg" },
  { id: 3, name: "Четыре сыра", category: "classic", price: 620, rating: 4.7, desc: "Моцарелла, дорблю, чеддер, пармезан", img: "img/3.jpg" },
  { id: 4, name: "Острая дьявола", category: "spicy", price: 580, rating: 4.6, desc: "Халапеньо, чили, пепперони", img: "img/4.jpg" },
  { id: 5, name: "Вегетарианская", category: "veg", price: 480, rating: 4.5, desc: "Перец, грибы, томаты, оливки", img: "img/5.jpg" },
  { id: 6, name: "Мясная", category: "meat", price: 650, rating: 4.8, desc: "Ветчина, бекон, салями", img: "img/6.jpg" },
  { id: 7, name: "Гавайская", category: "classic", price: 520, rating: 4.4, desc: "Курица, ананас, моцарелла", img: "img/7.jpg" },
  { id: 8, name: "Грибная", category: "veg", price: 490, rating: 4.6, desc: "Шампиньоны, лук, сливочный соус", img: "img/8.jpg" },
  { id: 9, name: "Карбонара", category: "meat", price: 610, rating: 4.7, desc: "Бекон, яйцо, пармезан, сливки", img: "img/9.jpg" },
  { id: 10, name: "Мексикана", category: "spicy", price: 590, rating: 4.8, desc: "Халапеньо, перец, фарш, фасоль", img: "img/10.jpg" },
  { id: 11, name: "Тоскана", category: "classic", price: 560, rating: 4.6, desc: "Томаты, моцарелла, базилик, чеснок", img: "img/11.jpg" },
  { id: 12, name: "Сырный бортик", category: "classic", price: 640, rating: 4.9, desc: "Двойная моцарелла в бортике", img: "img/12.jpg" },
];

const state = { cart: [], orders: [], favorites: [], custom: { size: "Средняя", base: 300, ingredients: [] } };

const sizes = [
  { name: "Малая", price: 250 },
  { name: "Средняя", price: 300 },
  { name: "Большая", price: 380 },
];

const ingredientsList = [
  { name: "Моцарелла", price: 60, emoji: "🧀" },
  { name: "Пепперони", price: 80, emoji: "🌶️" },
  { name: "Грибы", price: 50, emoji: "🍄" },
  { name: "Халапеньо", price: 40, emoji: "🔥" },
  { name: "Бекон", price: 90, emoji: "🥓" },
  { name: "Оливки", price: 45, emoji: "🫒" },
  { name: "Ананас", price: 55, emoji: "🍍" },
  { name: "Томаты", price: 40, emoji: "🍅" },
];

function showPage(page) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  const target = document.getElementById("page-" + page);
  if (target) target.classList.add("active");
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  const btn = document.querySelector(`.nav-btn[onclick="showPage('${page}')"]`);
  if (btn) btn.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderCards(list, containerId) {
  const el = document.getElementById(containerId);
  el.innerHTML = list.map(p => `
    <div class="card">
      <img class="card-img" src="${p.img}" alt="${p.name}" loading="lazy">
      <h3>${p.name}</h3>
      <p class="desc">${p.desc}</p>
      <div class="meta">
        <span class="price">${p.price} ₽</span>
        <button class="add" onclick="addToCart(${p.id})">В корзину</button>
      </div>
    </div>
  `).join("");
}

function applyFilters() {
  const q = document.getElementById("searchInput").value.toLowerCase();
  const cat = document.getElementById("categoryFilter").value;
  const sort = document.getElementById("sortFilter").value;

  let list = pizzas.filter(p =>
    p.name.toLowerCase().includes(q) && (cat === "all" || p.category === cat)
  );
  if (sort === "priceAsc") list.sort((a, b) => a.price - b.price);
  if (sort === "priceDesc") list.sort((a, b) => b.price - a.price);
  if (sort === "rating") list.sort((a, b) => b.rating - a.rating);

  renderCards(list, "menuCards");
}

function addToCart(id) {
  const pizza = pizzas.find(p => p.id === id);
  const item = state.cart.find(c => c.id === id);
  if (item) item.qty++;
  else state.cart.push({ ...pizza, qty: 1 });
  updateCart();
  toggleCart(true);
}

function removeFromCart(id) {
  state.cart = state.cart.filter(c => c.id !== id);
  updateCart();
}

function updateCart() {
  const count = state.cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById("cartCount").textContent = count;

  const items = document.getElementById("cartItems");
  items.innerHTML = state.cart.map(c => `
    <div class="cart-item">
      <span>${c.name} × ${c.qty}</span>
      <span>${c.price * c.qty} ₽ <button onclick="removeFromCart(${c.id})">✕</button></span>
    </div>
  `).join("") || "<p style='color:#888'>Корзина пуста</p>";

  const total = state.cart.reduce((s, c) => s + c.price * c.qty, 0);
  document.getElementById("cartTotal").textContent = total;
}

function toggleCart(forceOpen) {
  const panel = document.getElementById("cartPanel");
  if (forceOpen === true) panel.classList.add("open");
  else panel.classList.toggle("open");
}

function checkout() {
  if (state.cart.length === 0) return alert("Корзина пуста");
  state.orders.push({
    items: [...state.cart],
    total: state.cart.reduce((s, c) => s + c.price * c.qty, 0),
    date: new Date().toLocaleString(),
  });
  state.cart = [];
  updateCart();
  toggleCart();
  alert("Заказ оформлен! Спасибо 🍕");
  renderOrders();
}

function renderOrders() {
  const el = document.getElementById("orderHistory");
  const countEl = document.getElementById("ordersCount");
  if (countEl) countEl.textContent = state.orders.length;
  if (state.orders.length === 0) { el.innerHTML = "<li>Пока пусто</li>"; return; }
  el.innerHTML = state.orders.map(o =>
    `<li>${o.date} — ${o.items.map(i => i.name + "×" + i.qty).join(", ")} — ${o.total} ₽</li>`
  ).join("");
}

/* КОНСТРУКТОР */
function renderBuilder() {
  document.getElementById("sizeChips").innerHTML = sizes.map(s =>
    `<button class="chip ${state.custom.size === s.name ? "selected" : ""}" onclick="selectSize('${s.name}', ${s.price})">${s.name} — ${s.price} ₽</button>`
  ).join("");

  document.getElementById("ingredientChips").innerHTML = ingredientsList.map(i =>
    `<button class="chip ${state.custom.ingredients.includes(i.name) ? "selected" : ""}" onclick="toggleIngredient('${i.name}', ${i.price})">${i.emoji} ${i.name} +${i.price} ₽</button>`
  ).join("");

  updateBuilder();
}

function selectSize(name, price) {
  state.custom.size = name;
  state.custom.base = price;
  renderBuilder();
}

function toggleIngredient(name, price) {
  const idx = state.custom.ingredients.indexOf(name);
  if (idx === -1) state.custom.ingredients.push(name);
  else state.custom.ingredients.splice(idx, 1);
  renderBuilder();
}

function updateBuilder() {
  const ingSum = state.custom.ingredients.reduce((s, name) => {
    const ing = ingredientsList.find(i => i.name === name);
    return s + (ing ? ing.price : 0);
  }, 0);
  document.getElementById("builderTotal").textContent = state.custom.base + ingSum;

  const preview = document.getElementById("builderIngredients");
  preview.innerHTML = state.custom.ingredients.map(name => {
    const ing = ingredientsList.find(i => i.name === name);
    return `<span>${ing ? ing.emoji : ""}</span>`;
  }).join("");
}

function addCustomToCart() {
  const ingSum = state.custom.ingredients.reduce((s, name) => {
    const ing = ingredientsList.find(i => i.name === name);
    return s + (ing ? ing.price : 0);
  }, 0);
  const price = state.custom.base + ingSum;
  const name = `Своя (${state.custom.size})` + (state.custom.ingredients.length ? ": " + state.custom.ingredients.join(", ") : "");
  state.cart.push({ id: Date.now(), name, price, img: "img/1.jpg", qty: 1 });
  updateCart();
  toggleCart(true);
}

/* ФОРМА */
function sendContact(e) {
  e.preventDefault();
  alert("Сообщение отправлено! Мы свяжемся с вами.");
  e.target.reset();
}

/* ИНИЦИАЛИЗАЦИЯ */
renderCards(pizzas.slice(0, 4), "popularCards");
renderCards(pizzas, "menuCards");
updateCart();
renderOrders();
renderBuilder();