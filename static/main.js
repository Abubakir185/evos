// DOM elementlari (using IDs exactly as in your HTML)
const cartPanel    = document.getElementById('cartPanel');
const cartItems    = document.getElementById('cartItems');
const cartSummary  = document.getElementById('cartSummary');
const cartTotal    = document.getElementById('cartTotal');
// Use catCartCount in place of cartCount since that's what exists in HTML
const cartCount    = document.getElementById('catCartCount');
const closeCart    = document.getElementById('closeCart');
const catCartBtn   = document.getElementById('catCartBtn');
const cartBuyBtn   = document.getElementById('cartBuyBtn');

// Event handler: open cart when category cart button is clicked
if (catCartBtn) {
  catCartBtn.addEventListener('click', () => {
    cartPanel.style.display = "block";
    loadCart();  // your loadCart function
  });
}

// Event handler: close cart when close button is clicked
if (closeCart) {
  closeCart.addEventListener('click', () => {
    cartPanel.style.display = "none";
  });
}

// 🛒 Savatga qo'shish funksiyasi
document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    const productId = btn.getAttribute('data-id');
    addToCart(productId);
  });
});

function addToCart(productId) {
  fetch(`/cart/add/${productId}/`)
    .then(response => response.json())
    .then(data => {
      cartCount.innerText = data.count;
      if (catCartCount) catCartCount.innerText = data.count;
      loadCart();
    })
    .catch(error => console.error('Error adding to cart:', error));
}

// 🔄 Savatni backenddan yuklash
function loadCart() {
  fetch('/cart/items/')
    .then(response => response.json())
    .then(data => {
      cartItems.innerHTML = '';
      if (data.items.length === 0) {
        cartItems.innerHTML = "<p>Savat bo‘sh</p>";
        cartSummary.style.display = 'none';
        return;
      }
      data.items.forEach(item => {
        cartItems.innerHTML += `
          <div class="cart-item" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
            <h4 style="flex:1;margin:0;">${item.product}</h4>
            <span style="margin:0 10px;">${parseInt(item.total).toLocaleString('uz-UZ')} so‘m</span>
            <div class="cart-item-controls" style="display:flex;align-items:center;">
              <button class="cart-dec" data-id="${item.id}" type="button">−</button>
              <span class="count" style="margin:0 5px;">${item.quantity}</span>
              <button class="cart-inc" data-id="${item.id}" type="button">+</button>
            </div>
            <button class="cart-remove" data-id="${item.id}" title="O'chirish" style="margin-left:10px;">🗑️</button>
          </div>
        `;
      });
      cartSummary.style.display = 'block';
      cartTotal.innerText = parseInt(data.total).toLocaleString('uz-UZ') + " so'm";
      cartCount.innerText = data.count;

      // Yangilash uchun tugmalarga event biriktirish
      document.querySelectorAll('.cart-remove').forEach(btn => {
        btn.addEventListener('click', () => removeFromCart(btn.getAttribute('data-id')));
      });
      document.querySelectorAll('.cart-dec').forEach(btn => {
        btn.addEventListener('click', () => updateCart(btn.getAttribute('data-id'), 'minus'));
      });
      document.querySelectorAll('.cart-inc').forEach(btn => {
        btn.addEventListener('click', () => updateCart(btn.getAttribute('data-id'), 'plus'));
      });
    })
    .catch(error => console.error('Error loading cart:', error));
}

// ➕➖ Savatdagi miqdorni yangilash
function updateCart(itemId, action) {
  fetch(`/cart/update/${itemId}/${action}/`)
    .then(response => response.json())
    .then(data => {
      cartCount.innerText = data.count;
      loadCart();
    })
    .catch(error => console.error('Error updating cart:', error));
}

// ❌ Savatdan mahsulotni olib tashlash
function removeFromCart(itemId) {
  fetch(`/cart/remove/${itemId}/`)
    .then(response => response.json())
    .then(data => {
      cartCount.innerText = data.count;
      loadCart();
    })
    .catch(error => console.error('Error removing from cart:', error));
}

// Mahsulot kartochkalaridagi "Savatga qo'shish" tugmasiga event biriktirish
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll(".product-card button.add-to-cart, .swiper-slide button.add-to-cart").forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      const card = button.closest(".product-card, .swiper-slide");
      const productId = card.getAttribute('data-id');
      if (productId) {
        addToCart(productId);
      }
    });
  });
});

document.addEventListener("DOMContentLoaded", function() {
  // HTML elementlari (ID'lariga mos)
  const cartPanel   = document.getElementById("cartPanel");
  const cartItems   = document.getElementById("cartItems");
  const cartSummary = document.getElementById("cartSummary");
  const cartTotal   = document.getElementById("cartTotal");
  const cartCount   = document.getElementById("catCartCount");
  const closeCart   = document.getElementById("closeCart");
  const catCartBtn  = document.getElementById("catCartBtn");

  // Savat panelini ochish
  if (catCartBtn) {
    catCartBtn.addEventListener("click", function() {
      cartPanel.style.display = "block";
      loadCart();
    });
  }
  // Savat panelini yopish
  if (closeCart) {
    closeCart.addEventListener("click", function() {
      cartPanel.style.display = "none";
    });
  }
  
  // Yagona event delegation: barcha tugmalar uchun
  document.addEventListener("click", function(e) {
    const target = e.target;
    
    // "Savatga qo'shish" tugmasi
    if (target.matches(".add-to-cart")) {
      e.preventDefault();
      const card = target.closest(".product-card, .swiper-slide");
      if (!card) {
        console.error("Mahsulot kartochkasi topilmadi");
        return;
      }
      const productId = card.getAttribute("data-id");
      if (!productId) {
        console.error("Mahsulot ID topilmadi");
        return;
      }
      // Tugma o'rniga counter UI: dastlab 1 dona ko'rsatiladi
      const counterHtml = `
        <div class="counter-wrap">
          <button class="cart-dec" data-id="${productId}" type="button">−</button>
          <span class="count">1</span>
          <button class="cart-inc" data-id="${productId}" type="button">+</button>
        </div>
      `;
      target.outerHTML = counterHtml;
      // Savat panelini ochamiz va backendga qo‘shish soʻrovini yuboramiz
      cartPanel.style.display = "block";
      addToCart(productId);
      return;
    }
    
    // Plus tugmasi bosilganda
    if (target.matches(".cart-inc")) {
      e.preventDefault();
      const id = target.getAttribute("data-id");
      if (!id) {
        console.error("Plus tugmasida mahsulot ID topilmadi");
        return;
      }
      const counterWrap = target.closest(".counter-wrap");
      // removalFlag false: bu yerda plus tugmasi bosilganda mahsulot miqdori oshiriladi
      updateCart(id, "plus", counterWrap, false);
      return;
    }
    
    // Minus tugmasi bosilganda
    if (target.matches(".cart-dec")) {
      e.preventDefault();
      const id = target.getAttribute("data-id");
      if (!id) {
        console.error("Minus tugmasida mahsulot ID topilmadi");
        return;
      }
      const counterWrap = target.closest(".counter-wrap");
      const countEl = counterWrap.querySelector(".count");
      let currentCount = parseInt(countEl.innerText);
      // Agar miqdor 1 bo'lsa va minus bosilsa, UI "Add to Cart" holatiga qaytadi
      if (currentCount === 1) {
        updateCart(id, "minus", counterWrap, true);
      } else {
        updateCart(id, "minus", counterWrap, false);
      }
      return;
    }
    
    // Savatdan olib tashlash tugmasi bosilganda
    if (target.matches(".cart-remove")) {
      e.preventDefault();
      const itemId = target.getAttribute("data-id");
      if (!itemId) {
        console.error("Olib tashlash tugmasida ID topilmadi");
        return;
      }
      removeFromCart(itemId);
      return;
    }
  });
  
  // Backendga mahsulot qo'shish
  function addToCart(productId) {
    fetch(`/cart/add/${productId}/`)
      .then(response => response.json())
      .then(data => {
        if (cartCount) cartCount.innerText = data.count;
        loadCart();
      })
      .catch(error => console.error("addToCart xatoligi:", error));
  }
  
  // Savatni yuklash
  function loadCart() {
    // Savat panelini majburiy ochamiz
    cartPanel.style.display = "block";
    fetch("/cart/items/")
      .then(response => response.json())
      .then(data => {
        cartItems.innerHTML = "";
        if (data.items.length === 0) {
          cartItems.innerHTML = "<p>Savat bo‘sh</p>";
          cartSummary.style.display = "none";
          return;
        }
        data.items.forEach(item => {
          cartItems.innerHTML += `
            <div class="cart-item" style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
              <h4 style="flex:1; margin:0;">${item.product}</h4>
              <span style="margin:0 10px;">${parseInt(item.total).toLocaleString("uz-UZ")} so‘m</span>
              <div class="cart-item-controls" style="display:flex; align-items:center;">
                <button class="cart-dec" data-id="${item.id}" type="button">−</button>
                <span class="count" style="margin:0 5px;">${item.quantity}</span>
                <button class="cart-inc" data-id="${item.id}" type="button">+</button>
              </div>
              <button class="cart-remove" data-id="${item.id}" title="O'chirish" style="margin-left:10px;">🗑️</button>
            </div>
          `;
        });
        cartSummary.style.display = "block";
        if (cartTotal) {
          cartTotal.innerText = parseInt(data.total).toLocaleString("uz-UZ") + " so'm";
        }
        if (cartCount) {
          cartCount.innerText = data.count;
        }
      })
      .catch(error => console.error("loadCart xatoligi:", error));
  }
  
  // Miqdorni oshirish/kamaytirish
  // removalFlag: true bo'lsa, minus bosilganda miqdor 1 bo'lsa, UI "Add to Cart" ga qaytariladi
  function updateCart(itemId, action, counterWrap, removalFlag) {
    fetch(`/cart/update/${itemId}/${action}/`)
      .then(response => response.json())
      .then(data => {
        if (counterWrap) {
          // data.item_quantity - yangilangan mahsulot miqdori
          if (removalFlag && data.item_quantity === 0) {
            // Miqdor nol bo'lsa, mahsulot kartasini asl holatga qaytaramiz
            const productCard = counterWrap.closest(".product-card, .swiper-slide");
            if (productCard) {
              productCard.innerHTML = `
                ${ productCard.querySelector("img") ? productCard.querySelector("img").outerHTML : "" }
                ${ productCard.querySelector("h3") ? productCard.querySelector("h3").outerHTML : "" }
                <button class="add-to-cart" data-id="${productCard.getAttribute("data-id")}">Savatga qo‘shish</button>
              `;
            }
          } else {
            const countEl = counterWrap.querySelector(".count");
            if (countEl) {
              countEl.innerText = data.item_quantity;
            }
          }
        }
        if (cartCount) cartCount.innerText = data.count;
        loadCart();
      })
      .catch(error => console.error("updateCart xatoligi:", error));
  }
  
  // Savatdan olib tashlash
  function removeFromCart(itemId) {
    fetch(`/cart/remove/${itemId}/`)
      .then(response => response.json())
      .then(data => {
        if (cartCount) cartCount.innerText = data.count;
        loadCart();
      })
      .catch(error => console.error("removeFromCart xatoligi:", error));
  }
});
