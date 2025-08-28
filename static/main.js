// Savat JS
const cartBtn = document.getElementById('cartBtn');
const cartPanel = document.getElementById('cartPanel');
const closeCart = document.getElementById('closeCart');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const catCartBtn = document.getElementById('catCartBtn');
const catCartCount = document.getElementById('catCartCount');
const cartSummary = document.getElementById('cartSummary');
const cartTotal = document.getElementById('cartTotal');
const cartBuyBtn = document.getElementById('cartBuyBtn');

let cart = [];

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.count, 0);
  cartCount.innerText = count;
  if (catCartCount) catCartCount.innerText = count;
}

cartBtn && cartBtn.addEventListener('click', () => {
  cartPanel.classList.add('active');
});
closeCart && closeCart.addEventListener('click', () => {
  cartPanel.classList.remove('active');
});
catCartBtn && catCartBtn.addEventListener('click', () => {
  cartPanel.classList.add('active');
});

function getProductId(card) {
  const title = card.querySelector("h3").innerText;
  const price = card.querySelector("p").innerText;
  return title + "|" + price;
}

function setButtonToCounter(btn, card, count) {
  btn.outerHTML = `
    <div class="counter-wrap">
      <button class="decrement" type="button">−</button>
      <span class="count">${count}</span>
      <button class="increment" type="button">+</button>
    </div>
  `;
  const wrap = card.querySelector('.counter-wrap');
  wrap.querySelector('.decrement').addEventListener('click', () => {
    let current = parseInt(wrap.querySelector('.count').innerText);
    current--;
    if (current <= 0) {
      const id = getProductId(card);
      cart = cart.filter(item => item.id !== id);
      updateCartCount();
      renderCart();
      wrap.outerHTML = `<button>Savatga qo'shish</button>`;
      const newBtn = card.querySelector('button');
      newBtn.addEventListener('click', () => addToCart(newBtn, card));
    } else {
      wrap.querySelector('.count').innerText = current;
      const id = getProductId(card);
      cart.forEach(item => {
        if (item.id === id) item.count = current;
      });
      updateCartCount();
      renderCart();
    }
  });
  wrap.querySelector('.increment').addEventListener('click', () => {
    let current = parseInt(wrap.querySelector('.count').innerText);
    current++;
    wrap.querySelector('.count').innerText = current;
    const id = getProductId(card);
    cart.forEach(item => {
      if (item.id === id) item.count = current;
    });
    updateCartCount();
    renderCart();
  });
}

function addToCart(btn, card) {
  const id = getProductId(card);
  const title = card.querySelector("h3").innerText;
  const price = card.querySelector("p").innerText;
  let found = cart.find(item => item.id === id);
  if (found) return;
  cart.push({ id, title, price, count: 1 });
  updateCartCount();
  renderCart();
  setButtonToCounter(btn, card, 1);
}

document.querySelectorAll(".product-card button, .swiper-slide button").forEach(btn => {
  const card = btn.closest(".product-card, .swiper-slide");
  btn.addEventListener('click', () => addToCart(btn, card));
});

function renderCart() {
  cartItems.innerHTML = "";
  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Savat bo‘sh</p>";
    cartSummary.style.display = "none";
  } else {
    cart.forEach(item => {
      const div = document.createElement("div");
      div.classList.add("cart-item");
      div.innerHTML = `
        <button class="cart-remove" data-id="${item.id}" title="O'chirish">🗑️</button>
        <h4>${item.title}</h4>
        <span>${parseInt(item.price).toLocaleString('uz-UZ')} so'm</span>
        <div class="cart-item-controls">
          <button class="cart-dec" data-id="${item.id}" type="button">−</button>
          <span class="count">${item.count}</span>
          <button class="cart-inc" data-id="${item.id}" type="button">+</button>
        </div>
      `;
      cartItems.appendChild(div);
    });
    // Umumiy narx hisoblash
    let total = 0;
    cart.forEach(item => {
      let priceNum = parseInt(item.price);
      total += priceNum * item.count;
    });
    cartTotal.innerText = total.toLocaleString('uz-UZ') + " so'm";
    cartSummary.style.display = "block";
    cartBuyBtn.onclick = function() {
      alert("Buyurtma qabul qilindi!");
      cart = [];
      updateCartCount();
      renderCart();
      document.querySelectorAll(".product-card, .swiper-slide").forEach(card => {
        const wrap = card.querySelector('.counter-wrap');
        if (wrap) {
          wrap.outerHTML = `<button>Savatga qo'shish</button>`;
          const newBtn = card.querySelector('button');
          newBtn.addEventListener('click', () => addToCart(newBtn, card));
        }
      });
    };
    cartItems.querySelectorAll('.cart-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        cart = cart.filter(i => i.id !== id);
        updateCartCount();
        renderCart();
        document.querySelectorAll(".product-card, .swiper-slide").forEach(card => {
          if (getProductId(card) === id) {
            const wrap = card.querySelector('.counter-wrap');
            if (wrap) {
              wrap.outerHTML = `<button>Savatga qo'shish</button>`;
              const newBtn = card.querySelector('button');
              newBtn.addEventListener('click', () => addToCart(newBtn, card));
            }
          }
        });
      });
    });
    cartItems.querySelectorAll('.cart-dec').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        let item = cart.find(i => i.id === id);
        if (item) {
          item.count--;
          if (item.count <= 0) {
            cart = cart.filter(i => i.id !== id);
            document.querySelectorAll(".product-card, .swiper-slide").forEach(card => {
              if (getProductId(card) === id) {
                const wrap = card.querySelector('.counter-wrap');
                if (wrap) {
                  wrap.outerHTML = `<button>Savatga qo'shish</button>`;
                  const newBtn = card.querySelector('button');
                  newBtn.addEventListener('click', () => addToCart(newBtn, card));
                }
              }
            });
          }
          updateCartCount();
          renderCart();
        }
      });
    });
    cartItems.querySelectorAll('.cart-inc').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        let item = cart.find(i => i.id === id);
        if (item) {
          item.count++;
          updateCartCount();
          renderCart();
          document.querySelectorAll(".product-card, .swiper-slide").forEach(card => {
            if (getProductId(card) === id) {
              const wrap = card.querySelector('.counter-wrap');
              if (wrap) wrap.querySelector('.count').innerText = item.count;
            }
          });
        }
      });
    });
  }
}

// Category bar: scroll -> full-width rectangular
      const catWrap = document.getElementById('catWrap');
      const banner = document.querySelector('.banner');
      function handleCatBar() {
        const trigger = (window.scrollY || window.pageYOffset) > (banner.offsetHeight - 40);
        if (trigger) catWrap.classList.add('scrolled');
        else catWrap.classList.remove('scrolled');
      }
      window.addEventListener('scroll', handleCatBar);
      handleCatBar();

      // Elements
      const scroller = document.getElementById('catScroll');
      const prevBtn = document.getElementById('catPrev');
      const nextBtn = document.getElementById('catNext');
      const links = Array.from(document.querySelectorAll('.categories a'));
      const sections = Array.from(document.querySelectorAll('section[id]'));

      // Show/hide arrows based on overflow
      function updateArrowVisibility() {
        if (scroller.scrollWidth > scroller.clientWidth + 5) {
          prevBtn.style.display = 'flex';
          nextBtn.style.display = 'flex';
        } else {
          prevBtn.style.display = 'none';
          nextBtn.style.display = 'none';
        }
      }
      window.addEventListener('resize', updateArrowVisibility);
      updateArrowVisibility();

      // Helper: center a link inside scroller
      function centerLink(link) {
        const linkRect = link.getBoundingClientRect();
        const scrollerRect = scroller.getBoundingClientRect();
        const offset = link.offsetLeft - (scroller.clientWidth / 2) + (link.offsetWidth / 2);
        scroller.scrollTo({ left: offset, behavior: 'smooth' });
      }

      // When clicking a category link -> smooth scroll to section (account for sticky cat)
      links.forEach(link => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const targetId = link.getAttribute('href').slice(1);
          const target = document.getElementById(targetId);
          if (!target) return;

          // remove active from others, set active to clicked
          links.forEach(l => l.classList.remove('active'));
          link.classList.add('active');

          // center the clicked link
          centerLink(link);

          // scroll to section — adjust for sticky cat height
          const offset = target.getBoundingClientRect().top + window.pageYOffset - (catWrap.offsetHeight + 8);
          window.scrollTo({ top: offset, behavior: 'smooth' });
        });
      });

      // Arrows behavior: scroll by 60% of scroller width
      prevBtn.addEventListener('click', () => {
        scroller.scrollBy({ left: -Math.round(scroller.clientWidth * 0.6), behavior: 'smooth' });
      });
      nextBtn.addEventListener('click', () => {
        scroller.scrollBy({ left: Math.round(scroller.clientWidth * 0.6), behavior: 'smooth' });
      });

      // IntersectionObserver — qaysi section ko‘rinayotganini aniqlash va active qilish
      const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.55 // bo‘limning ko‘pi 55% ko‘ringanda ishlaydi
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            // top nav linkni active qilamiz
            links.forEach(link => {
              if (link.getAttribute('href') === ('#' + id)) {
                if (!link.classList.contains('active')) {
                  links.forEach(l => l.classList.remove('active'));
                  link.classList.add('active');
                  centerLink(link); // active bo'lganda markazga keltiramiz
                }
              }
            });
          }
        });
      }, observerOptions);

      // Observe each product section (exclude hits-section if it has no id)
      sections.forEach(section => observer.observe(section));

      // Initial: agar sahifa boshida DOMda active link bor bo'lsa uni markazga keltirish
      window.addEventListener('load', () => {
        const initial = document.querySelector('.categories a.active');
        if (initial) centerLink(initial);
      });

      // Agar foydalanuvchi klaviatura bilan (tab) linkka kelsa ham markazlash
      links.forEach(link => {
        link.addEventListener('focus', () => centerLink(link));
      });
