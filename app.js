/* AURELLE demo storefront — cart, variants, drawer, FAQ, sticky bar.
   Mirrors how a Shopify product page behaves (variant pricing, cart drawer,
   free-shipping progress) in plain JS so it runs anywhere, no backend. */

"use strict";

/* ---------- Catalog (single source of truth, like Shopify variants) ---------- */
const PRODUCT = {
  title: "Vitamin C Brightening Serum",
  variants: {
    "30ml":  { label: "30 ml",  name: "30 ml — 1 month supply",        price: 599,  compareAt: 999,  perMl: "₹20/ml" },
    "50ml":  { label: "50 ml",  name: "50 ml — 6 weeks supply",        price: 899,  compareAt: 1499, perMl: "₹18/ml" },
    "pack3": { label: "Pack of 3 (30 ml × 3)", name: "Pack of 3 — Buy 2 Get 1 FREE", price: 1198, compareAt: 2997, perMl: "₹13/ml" }
  }
};
const FREE_SHIPPING_THRESHOLD = 499;
const SHIPPING_FEE = 49;

const inr = (n) => "₹" + n.toLocaleString("en-IN");

/* ---------- State ---------- */
let selectedVariant = "30ml";
let quantity = 1;
const cart = new Map(); // variantId -> qty

/* ---------- Elements ---------- */
const $ = (id) => document.getElementById(id);
const els = {
  price: $("price"), compare: $("price-compare"), off: $("price-off"),
  perMl: $("per-ml"), variantName: $("variant-name"), labelSize: $("label-size"),
  qtyValue: $("qty-value"), atcPrice: $("atc-price"),
  cartCount: $("cart-count"), drawer: $("cart-drawer"), overlay: $("overlay"),
  drawerItems: $("drawer-items"), drawerEmpty: $("drawer-empty"),
  drawerFoot: $("drawer-foot"), drawerCount: $("drawer-count"),
  subtotal: $("cart-subtotal"), savings: $("cart-savings"), shipping: $("cart-shipping"),
  shipMsg: $("ship-msg"), shipFill: $("ship-fill"),
  stickyBar: $("sticky-bar"), stickyPrice: $("sticky-price"),
  stickyCompare: $("sticky-compare"), stickyVariant: $("sticky-variant"),
  toast: $("toast"), whatsapp: $("whatsapp-order")
};

/* ---------- Variant / quantity ---------- */
function renderVariant() {
  const v = PRODUCT.variants[selectedVariant];
  const offPct = Math.round((1 - v.price / v.compareAt) * 100);
  els.price.textContent = inr(v.price);
  els.compare.textContent = inr(v.compareAt);
  els.off.textContent = offPct + "% OFF";
  els.perMl.textContent = v.perMl;
  els.variantName.textContent = v.name;
  els.labelSize.textContent = v.label.replace(" (30 ml × 3)", " × 3");
  els.atcPrice.textContent = inr(v.price * quantity);
  els.stickyPrice.textContent = inr(v.price);
  els.stickyCompare.textContent = inr(v.compareAt);
  els.stickyVariant.textContent = v.label;
  document.querySelectorAll(".variant").forEach((btn) =>
    btn.classList.toggle("is-active", btn.dataset.variant === selectedVariant));
  const msg = `Hi AURELLE! I want to order the ${PRODUCT.title} (${v.label}) for ${inr(v.price)}.`;
  els.whatsapp.href = "https://wa.me/919876543210?text=" + encodeURIComponent(msg);
}

document.querySelectorAll(".variant").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedVariant = btn.dataset.variant;
    renderVariant();
  });
});

$("qty-minus").addEventListener("click", () => {
  quantity = Math.max(1, quantity - 1);
  els.qtyValue.textContent = quantity;
  renderVariant();
});
$("qty-plus").addEventListener("click", () => {
  quantity = Math.min(10, quantity + 1);
  els.qtyValue.textContent = quantity;
  renderVariant();
});

/* ---------- Cart ---------- */
function cartTotals() {
  let count = 0, subtotal = 0, compareTotal = 0;
  cart.forEach((qty, id) => {
    const v = PRODUCT.variants[id];
    count += qty;
    subtotal += v.price * qty;
    compareTotal += v.compareAt * qty;
  });
  return { count, subtotal, savings: compareTotal - subtotal };
}

function renderCart() {
  const { count, subtotal, savings } = cartTotals();

  els.cartCount.hidden = count === 0;
  els.cartCount.textContent = count;
  els.drawerCount.textContent = count ? `(${count} item${count > 1 ? "s" : ""})` : "";
  els.drawerEmpty.hidden = count > 0;
  els.drawerFoot.hidden = count === 0;

  // Free-shipping progress
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
  els.shipFill.style.width = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100) + "%";
  els.shipMsg.innerHTML = count === 0
    ? `Add ${inr(FREE_SHIPPING_THRESHOLD)} for FREE shipping`
    : remaining > 0
      ? `Add <strong>${inr(remaining)}</strong> more for FREE shipping`
      : "You've unlocked <strong>FREE shipping</strong>";

  // Line items
  els.drawerItems.innerHTML = "";
  cart.forEach((qty, id) => {
    const v = PRODUCT.variants[id];
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="cart-item__art">A</div>
      <div class="cart-item__body">
        <h4>${PRODUCT.title}</h4>
        <p class="cart-item__variant">${v.label}</p>
        <div class="cart-item__row">
          <div class="cart-item__qty">
            <button data-action="dec" aria-label="Decrease">−</button>
            <span>${qty}</span>
            <button data-action="inc" aria-label="Increase">+</button>
          </div>
          <div class="cart-item__price">
            <strong>${inr(v.price * qty)}</strong>
            <s>${inr(v.compareAt * qty)}</s>
          </div>
        </div>
        <button class="cart-item__remove" data-action="remove">Remove</button>
      </div>`;
    row.querySelectorAll("[data-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.action === "inc") cart.set(id, Math.min(10, qty + 1));
        if (btn.dataset.action === "dec") qty <= 1 ? cart.delete(id) : cart.set(id, qty - 1);
        if (btn.dataset.action === "remove") cart.delete(id);
        renderCart();
      });
    });
    els.drawerItems.appendChild(row);
  });

  els.subtotal.textContent = inr(subtotal);
  els.savings.textContent = "− " + inr(savings);
  els.shipping.textContent = subtotal === 0 ? "—"
    : subtotal >= FREE_SHIPPING_THRESHOLD ? "FREE" : inr(SHIPPING_FEE);
}

function addToCart(variantId, qty) {
  cart.set(variantId, Math.min(10, (cart.get(variantId) || 0) + qty));
  renderCart();
  openDrawer();
}

function openDrawer() {
  els.drawer.classList.add("is-open");
  els.drawer.setAttribute("aria-hidden", "false");
  els.overlay.hidden = false;
  requestAnimationFrame(() => els.overlay.classList.add("is-visible"));
  document.body.style.overflow = "hidden";
}
function closeDrawer() {
  els.drawer.classList.remove("is-open");
  els.drawer.setAttribute("aria-hidden", "true");
  els.overlay.classList.remove("is-visible");
  setTimeout(() => { els.overlay.hidden = true; }, 250);
  document.body.style.overflow = "";
}

$("add-to-cart").addEventListener("click", () => addToCart(selectedVariant, quantity));
$("sticky-add").addEventListener("click", () => addToCart(selectedVariant, 1));
$("cta-add").addEventListener("click", () => addToCart(selectedVariant, 1));
$("bundle-btn").addEventListener("click", () => {
  selectedVariant = "pack3";
  renderVariant();
  addToCart("pack3", 1);
});
$("buy-now").addEventListener("click", () => {
  addToCart(selectedVariant, quantity);
  showToast("Demo checkout — on a live Shopify store this goes straight to secure checkout.");
});
$("cart-open").addEventListener("click", openDrawer);
$("cart-close").addEventListener("click", closeDrawer);
els.overlay.addEventListener("click", closeDrawer);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawer(); });
$("checkout-btn").addEventListener("click", () =>
  showToast("Demo store — checkout is disabled. On Shopify this opens the secure checkout with COD + UPI."));

/* ---------- Toast ---------- */
let toastTimer;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.hidden = false;
  requestAnimationFrame(() => els.toast.classList.add("is-visible"));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.remove("is-visible");
    setTimeout(() => { els.toast.hidden = true; }, 300);
  }, 3600);
}

/* ---------- Gallery thumbs ---------- */
const captions = [
  "Front — 15% Vitamin C, dermatologist tested",
  "Texture — lightweight, fast-absorbing, non-sticky",
  "Ingredients — Vitamin C + HA + Kakadu Plum",
  "The ritual — cleanse, 3–4 drops, moisturise + SPF"
];
document.querySelectorAll(".thumb").forEach((thumb) => {
  thumb.addEventListener("click", () => {
    document.querySelectorAll(".thumb").forEach((t) => t.classList.remove("is-active"));
    thumb.classList.add("is-active");
    $("gallery-main").dataset.view = thumb.dataset.view;
    $("gallery-caption").textContent = captions[Number(thumb.dataset.view)];
  });
});

/* ---------- FAQ accordion ---------- */
document.querySelectorAll(".faq__item").forEach((item) => {
  const btn = item.querySelector(".faq__q");
  const panel = item.querySelector(".faq__a");
  btn.addEventListener("click", () => {
    const isOpen = item.classList.contains("is-open");
    document.querySelectorAll(".faq__item.is-open").forEach((other) => {
      other.classList.remove("is-open");
      other.querySelector(".faq__a").style.maxHeight = "0px";
      other.querySelector(".faq__q").setAttribute("aria-expanded", "false");
    });
    if (!isOpen) {
      item.classList.add("is-open");
      panel.style.maxHeight = panel.scrollHeight + "px";
      btn.setAttribute("aria-expanded", "true");
    }
  });
});

/* ---------- Sticky add-to-cart bar (appears after scrolling past buy buttons) ---------- */
const buyRow = document.querySelector(".buy-row");
const stickyObserver = new IntersectionObserver(
  ([entry]) => {
    const pastBuyRow = !entry.isIntersecting && entry.boundingClientRect.top < 0;
    els.stickyBar.hidden = false;
    els.stickyBar.classList.toggle("is-visible", pastBuyRow);
  },
  { threshold: 0 }
);
stickyObserver.observe(buyRow);

/* ---------- Pincode delivery check ---------- */
$("pincode-btn").addEventListener("click", () => {
  const pin = $("pincode").value.trim();
  const result = $("pincode-result");
  result.hidden = false;
  if (!/^\d{6}$/.test(pin)) {
    result.textContent = "Please enter a valid 6-digit pincode.";
    result.classList.add("is-error");
    return;
  }
  result.classList.remove("is-error");
  const days = pin.startsWith("1") || pin.startsWith("4") ? 2 : 3;
  const date = new Date(Date.now() + days * 86400000);
  const pretty = date.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
  result.textContent = `Delivery by ${pretty} to ${pin} · COD available`;
});

/* ---------- Init ---------- */
renderVariant();
renderCart();
