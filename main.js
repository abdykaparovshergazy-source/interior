
// 🛍 ПРОДУКТТАР БӨЛҮГҮ

let all = document.querySelector('.products');

function createCourse(el) {
  return `
    <div>
      <img src="${el.img}" alt="Blue chair">
      <div class="overlay">
        <span>↻</span>
        <span>♡</span>
        <span style="cursor:pointer;" onclick='addToCart(${JSON.stringify(el)})'>🛒</span>
      </div>
      <h3>${el.name}</h3>
      <p><span class="old-price">${el.oldPrice}</span> <span class="price">${el.price}</span></p>
      <p class="stars">★★★★★</p>
    </div>
  `;
}

function renderCourse(data) {
  all.innerHTML = data.map(createCourse).join('');
}

renderCourse(allData);











// 💬 ТЕСТИМОНАЛ БӨЛҮГҮ

function createTestimonialCard(el) {
  return `
    <div class="testimonial-card">
      <img src="${el.img}" alt="${el.name}">
      <h3>${el.name}</h3>
      <p class="position">${el.position}</p>
      <p class="rating">⭐ ${el.rating.toFixed(1)}</p>
      <p class="text">${el.text}</p>
    </div>
  `;
}

function renderTestimonials(data) {
  const container = document.getElementById("testimonialContainer");
  container.innerHTML = data.map(createTestimonialCard).join("");
}

renderTestimonials(testimonialsData);



// 🪑 PRODUCT LIST БӨЛҮГҮ

let productList = document.querySelector(".product-list");

function createProductCard(product) {
  return `
    <div class="product-card">
      <div class="product-img">
        <img src="${product.img}" alt="${product.name}">
        <div class="product-icons">
          <span>↻</span>
          <span>♡</span>
          <span style="cursor:pointer;" onclick='addToCart(${JSON.stringify(product)})'>🛒</span>
        </div>
      </div>
      <h3>${product.name}</h3>
      <div class="product-prices">
        ${product.oldPrice ? `<span class="old-price">$${product.oldPrice.toFixed(2)}</span>` : ""}
        <span class="new-price">$${product.price.toFixed(2)}</span>
      </div>
      <div class="product-rating">${"⭐".repeat(5)}</div>
    </div>
  `;
}

function renderProducts(data) {
  productList.innerHTML = data.map(createProductCard).join("");
}

renderProducts(productsData);



// ℹ️ INFO BAR БӨЛҮГҮ

function createInfoItem(el) {
  return `
    <div class="info-item">
      <img src="${el.icon}" alt="${el.title}">
      <div>
        <h4>${el.title}</h4>
        <p>${el.subtitle}</p>
      </div>
    </div>
  `;
}

function renderInfoBar(data) {
  const container = document.getElementById("infoBar");
  container.innerHTML = data.map(createInfoItem).join("");
}

renderInfoBar(infoData);



// 📰 МАКАЛА (ARTICLE) БӨЛҮГҮ

function createArticleCard(article) {
  return `
    <div class="article-card">
      <div style="position: relative;">
        <img src="${article.img}" alt="${article.title}">
        <div class="article-date">
          <span><p>${article.date.day}</p></span>
          <span>${article.date.month}</span>
        </div>
      </div>
      <div class="article-info">
        <div class="article-meta">
          <p>👤 ${article.author}</p>
          <p>💬 ${article.comments} Comments</p>
        </div>
        <h3 class="article-title">${article.title}</h3>
        <button>See More Product</button>
      </div>
    </div>
  `;
}

function renderArticles(data) {
  const container = document.getElementById("articlesContainer");
  container.innerHTML = data.map(createArticleCard).join("");
}

renderArticles(articlesData);





let cart = [];

// 🛒 Карзина ачуу/жабуу
function toggleCart() {
  const cartPopup = document.getElementById("cartPopup");
  cartPopup.style.display = cartPopup.style.display === "block" ? "none" : "block";
  renderCart();
}

// ❌ Карзина жабуу
function closeCart() {
  document.getElementById("cartPopup").style.display = "none";
}

// 🧾 Карзинаны көрсөтүү
function renderCart() {
  const cartPopup = document.getElementById("cartPopup");
  if (!cartPopup) return;

  if (cart.length === 0) {
    cartPopup.innerHTML = `
      <h3>Корзина</h3>
      <p style="text-align:center; color:#666;">Пустой</p>
      <button class="close-btn" onclick="closeCart()">закрыть</button>
    `;
  } else {
    let itemsHTML = cart.map((item, index) => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}">
        <div class="item-info">
          <p>${item.name}</p>
          <p>$${item.price}</p>
        </div>
        <button onclick="removeFromCart(${index})">✖</button>
      </div>
    `).join("");

    cartPopup.innerHTML = `
      <h3>Корзина</h3>
      ${itemsHTML}
      <p class="total">Сумма: $${cart.reduce((acc, item) => acc + item.price, 0).toFixed(2)}</p>
      <button class="close-btn" onclick="closeCart()">закрыть</button>
    `;
  }

  updateCartCount();
}

// ➕ Товар кошуу
function addToCart(product) {
  cart.push(product);
  renderCart();
  showNotification("✅ Товар добавлен в корзину");
  updateCartCount(); 
}

// ➖ Товар өчүрүү
function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
  updateCartCount(); // 
}

function updateCartCount() {
  const count = document.querySelector(".cart-count");
  count.textContent = cart.length;
  count.style.display = "inline-block";
}


// 🔔 Кыска билдирүү (notification)
function showNotification(message) {
  let oldNote = document.querySelector(".cart-notification");
  if (oldNote) oldNote.remove();

  const note = document.createElement("div");
  note.className = "cart-notification";
  note.textContent = message;
  document.body.appendChild(note);

  setTimeout(() => note.classList.add("show"), 10);
  setTimeout(() => {
    note.classList.remove("show");
    setTimeout(() => note.remove(), 300);
  }, 2000);
}

// 🧭 Карзина иконкасын иштетүү
document.addEventListener("DOMContentLoaded", function () {
  const cartIcon = document.getElementById("cartIcon");
  if (cartIcon) {
    cartIcon.addEventListener("click", toggleCart);
  }
  updateCartCount(); // башында 0 көрсөтүү
});








document.addEventListener('DOMContentLoaded', () => {
  const photoWrapper = document.getElementById('photoWrapper');
  const leftArrow = document.querySelector('.arrow.left');
  const rightArrow = document.querySelector('.arrow.right');

  rightArrow.addEventListener('click', () => {
    const firstCard = photoWrapper.firstElementChild;
    photoWrapper.appendChild(firstCard);
  });

  leftArrow.addEventListener('click', () => {
    const lastCard = photoWrapper.lastElementChild;
    photoWrapper.prepend(lastCard);
  });
});




document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('articlesContainer');
  const leftBtn = document.querySelector('.arrow.left1');
  const rightBtn = document.querySelector('.arrow.right1');

  rightBtn.addEventListener('click', () => {
    const firstCard = container.firstElementChild;
    container.appendChild(firstCard);
  });

  leftBtn.addEventListener('click', () => {
    const lastCard = container.lastElementChild;
    container.prepend(lastCard);
  });
});



// ❤️ ЖҮРӨК БАСЫЛГАНДА

document.addEventListener('click', function (e) {
  if (e.target.textContent.trim() === '♡') {
    e.target.classList.toggle('heart-active');
  }
});



document.addEventListener('click', function (e) {
  if (e.target.textContent.trim() === '♡') {
    e.target.classList.toggle('heart-active1');
  }
});








// === Кнопкалар аркылуу категория боюнча фильтр (модал менен) ===
document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll(".nav button");
  const modal = document.getElementById("categoryModal");
  const modalContent = document.querySelector(".modal-products");
  const closeModal = document.querySelector(".close-modal");

  function openModal() {
    modal.style.display = "flex";
  }

  function hideModal() {
    modal.style.display = "none";
  }

  function filterProducts(category) {
    let filtered;
    switch (category.toLowerCase()) {
      case "desk":
        filtered = allData.filter(p => p.category === "desk");
        break;
      case "bedroom":
        filtered = allData.filter(p => p.category === "bedroom");
        break;
      case "lighting":
        filtered = allData.filter(p => p.category === "lighting");
        break;
      case "accessories":
        filtered = allData.filter(p => p.category === "accessories");
        break;
      // default:
        // filtered = [];
    }

    // Модалдын ичиндеги продукт карталарын түзүү (сырткы стиль менен)
    if (filtered.length === 0) {
      modalContent.innerHTML = `<p style="text-align:center;">Товар нет</p>`;
    } else {
      modalContent.innerHTML = filtered.map(el => createCourse(el)).join(""); 
    }

    openModal();
  }

  // Кнопкалар иштеши үчүн
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      filterProducts(btn.textContent.trim());
    });
  });

  // Модалды жабуу
  closeModal.addEventListener("click", hideModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) hideModal();
  });
});













