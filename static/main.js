document.addEventListener("DOMContentLoaded", function () {
  const cartPanel   = document.getElementById("cartPanel");
  const cartItems   = document.getElementById("cartItems");
  const cartSummary = document.getElementById("cartSummary");
  const cartTotal   = document.getElementById("cartTotal");
  const cartCount   = document.getElementById("catCartCount");
  const closeCart   = document.getElementById("closeCart");
  const catCartBtn  = document.getElementById("catCartBtn");

  // 🧩 Event Delegation
  document.addEventListener("click", function (e) {
    const target = e.target;

    // 1. Add to Cart
    if (target.classList.contains("add-to-cart")) {
      e.preventDefault();

      const card = target.closest(".product-card, .swiper-slide");
      if (!card) return;

      const productId = card.getAttribute("data-id");
      if (!productId) return;

      // 🔁 Replace button with counter UI
      const counterHtml = `
        <div class="counter-wrap">
          <button class="cart-dec" data-id="${productId}" type="button">−</button>
          <span class="count">1</span>
          <button class="cart-inc" data-id="${productId}" type="button">+</button>
        </div>`;
      target.outerHTML = counterHtml;

      addToCart(productId);
      return;
    }

    // 2. Increase Quantity
    if (target.classList.contains("cart-inc")) {
      e.preventDefault();
      const productId = target.getAttribute("data-id");
      const counterWrap = target.closest(".counter-wrap");
      updateCart(productId, "plus", counterWrap, false);
      return;
    }

    // 3. Decrease Quantity
    if (target.classList.contains("cart-dec")) {
      e.preventDefault();
      const productId = target.getAttribute("data-id");
      const counterWrap = target.closest(".counter-wrap");
      const countEl = counterWrap.querySelector(".count");
      const count = parseInt(countEl.textContent);
      updateCart(productId, "minus", counterWrap, count === 1);
      return;
    }

    // 4. Remove from cart
    if (target.classList.contains("cart-remove")) {
      e.preventDefault();
      const itemId = target.getAttribute("data-id");
      removeFromCart(itemId);
      return;
    }

    // 5. Open Cart
    if (target === catCartBtn) {
      cartPanel.style.display = "block";
      loadCart();
      return;
    }

    // 6. Close Cart
    if (target === closeCart) {
      cartPanel.style.display = "none";
      return;
    }
  });

  // 🌐 Add to Cart
  function addToCart(productId) {
    fetch(`/cart/add/${productId}/`, { method: "POST" })
      .then(res => res.json())
      .then(data => {
        updateCartCount(data.count);
        loadCart();
      })
      .catch(err => console.error("addToCart error:", err));
  }

  // 🌐 Update Quantity
  function updateCart(productId, action, counterWrap, resetUI) {
    fetch(`/cart/update/${productId}/${action}/`)
      .then(res => res.json())
      .then(data => {
        updateCartCount(data.count);

        // 🔁 Reset UI if needed
        if (resetUI && data.item_quantity === 0) {
          const card = counterWrap.closest(".product-card, .swiper-slide");
          if (card) {
            const id = card.getAttribute("data-id");
            card.querySelector(".counter-wrap")?.remove();
            card.innerHTML += `<button class="add-to-cart" data-id="${id}">Savatga qo‘shish</button>`;
          }
        } else {
          const countEl = counterWrap.querySelector(".count");
          if (countEl) countEl.textContent = data.item_quantity;
        }

        loadCart();
      })
      .catch(err => console.error("updateCart error:", err));
  }

  // 🌐 Remove from Cart
  function removeFromCart(itemId) {
    fetch(`/cart/remove/${itemId}/`)
      .then(res => res.json())
      .then(data => {
        updateCartCount(data.count);
        loadCart();
      })
      .catch(err => console.error("removeFromCart error:", err));
  }

  // 🌐 Load Cart
  function loadCart() {
    fetch("/cart/items/")
      .then(res => res.json())
      .then(data => {
        cartItems.innerHTML = "";
        if (data.items.length === 0) {
          cartItems.innerHTML = "<p>Savat bo‘sh</p>";
          cartSummary.style.display = "none";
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

        cartSummary.style.display = "block";
        cartTotal.innerText = parseInt(data.total).toLocaleString("uz-UZ") + " so'm";
      })
      .catch(err => console.error("loadCart error:", err));
  }

  // 🔁 Update cart count globally
  function updateCartCount(count) {
    if (cartCount) cartCount.innerText = count;
  }
});
