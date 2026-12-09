const MENU_ITEMS = [
  {
    id: "001",
    name: "Dimsum Goreng Keju",
    image: "./assets/products/dimsumgorengkeju2.webp",
    category: "goreng",
    price: 10000,
    tag: "Bestseller",
    tagType: "bestseller",
    description: "3pcs Dimsum goreng dengan keju lumer di dalam",
  },
  {
    id: "002",
    name: "Dimsum Goreng Keju Mentai",
    image: "./assets/products/dimsumgorengmentai.webp",
    category: "mentai",
    price: 10000,
    tag: "Saus",
    tagType: "artisan",
    description: "3pcs Dimsum goreng dengan keju lumer di dalam dan saus mentai",
  },
  {
    id: "003",
    name: "Dimsum Kukus Ayam",
    image: "./assets/products/dimsumkukusayam.webp",
    category: "kukus",
    price: 10000,
    tag: "Original",
    tagType: "artisan",
    description: "3pcs Dimsum kukus original dengan isian daging ayam",
  },
  {
    id: "004",
    name: "Dimsum Kukus Ayam isi Keju",
    category: "kukus",
    image: "./assets/products/dimsumkukusayam.webp",
    price: 10000,
    tag: "Original",
    tagType: "artisan",
    description: "3pcs Dimsum kukus original dengan isian daging ayam dengan keju",
  },
  {
    id: "005",
    name: "Dimsum Kukus Udang",
    category: "kukus",
    image: "./assets/products/dimsumkukusudang.webp",
    price: 10000,
    tag: "Original",
    tagType: "artisan",
    description: "3pcs Dimsum kukus original dengan isian udang segar",
  },
  {
    id: "006",
    name: "Dimsum Mentai",
    category: "mentai",
    image: "./assets/products/dimsummentai.webp",
    price: 10000,
    tag: "Original",
    tagType: "artisan",
    description: "4pcs Dimsum kukus original dengan saus mentai",
  }
];

const state = {
  category: "All",
  cart: {},
};

function formatPrice(amount) {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

export function renderMenu(containerEl) {
  if (!containerEl) return;

  const visibleItem =
    state.category === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === state.category);

  containerEl.innerHTML = visibleItem
    .map((item) => {
      const qty = state.cart[item.id] || 0;
      return `<article class="menu-card" data-id="${item.id} loading="lazy"">
          <img src="${item.image}" alt="foto dimsum">
          <h3>${item.name}</h3>
          <p class="card-desk">${item.description}</p>
          <div class="card-num">
          <p class="price">${formatPrice(item.price)}</p>
          <div class="qty-controls">
            <button type="button" data-action="dec" data-id="${item.id}" aria-label="Kurangi ${item.name}">-</button>
            <span class="qty-value">${qty}</span>
            <button type="button" data-action="inc" data-id="${item.id}" aria-label="Tambah ${item.name}">+</button>
          </div>
          </div>
        </article>
        `;
    })
    .join("");
}

// cart

export function getCartSummary() {
  let totalCount = 0;
  let totalPrice = 0;

  const items = Object.entries(state.cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const menu = MENU_ITEMS.find((item) => item.id === id);

      if (!menu) return null;

      const subtotal = menu.price * qty;

      totalCount += qty;
      totalPrice += subtotal;

      return {
        ...menu,
        qty,
        subtotal,
      };
    })
    .filter(Boolean);

  return {
    items,
    totalCount,
    totalPrice,
  };
}

export function cartRender(cartListEl, cartCountEl, sumEl) {
  const { items, totalCount, totalPrice } = getCartSummary();

  // Update badge
  if (cartCountEl) {
    cartCountEl.textContent = totalCount;
  }

  // Update ringkasan cart
  if (!cartListEl) return;

  if (items.length === 0) {
    cartListEl.innerHTML = `
            <i class="fa-solid fa-bag-shopping"></i>
            <div>
                <h3 class="cart-desk">
                    Belum ada item yang dipilih
                </h3>
                <p class="cartAdd-info">
                    Tambahkan item untuk melakukan pemesanan
                    langsung ke WhatsApp
                </p>
            </div>
        `;

    sumEl.innerHTML = `<div class="order-summary-header" id="order-summary-header">
                <span style="font-size: 0.8rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: var(--text); font-family: var(--font-body);">
                  Menu Yang Dipilih
                </span>
                <button type="button" id="clearOrderBtn">
                  Hapus Semua
                </button>

                <ul class="order-summary-list">
                  <li style="font-size: 0.9rem; color: var(--text-muted);">
                    Belum ada menu yang dipilih. Kamu bisa memilih menu diatas atau tulis pesanan sendiri
                  </li>
                </ul>
                </div>

                <div class="order-summary-total">
                  <span>Estimasi Total</span>
                  <span class="orderSummaryTotal">
                    Rp 0
                  </span>
                </div>
                `;    

    return;
  }

  cartListEl.innerHTML = `
        <i class="fa-solid fa-bag-shopping"></i>
        <div>
            <h3 class="cart-desk">
                ${totalCount} Item dipilih
            </h3>

            <p class="cartAdd-info">
                Total: ${formatPrice(totalPrice)}
            </p>

        </div>
    `;
    sumEl.innerHTML =`<div class="order-summary-header" id="order-summary-header">
                <span style="font-size: 0.8rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: var(--text); font-family: var(--font-body);">
                  Menu Yang Dipilih
                </span>
                <button type="button" id="clearOrderBtn">
                  Hapus Semua
                </button>

                <ul class="order-summary-list">
                  ${items.map((item) => `
                    <li class="order-summary-list">
                    ${item.name} &times ${item.qty} - ${formatPrice(item.subtotal)}
                    `
                  ).join('')}
                </ul>
                </div>

                <div class="order-summary-total">
                  <span>Estimasi Total</span>
                  <span class="orderSummaryTotal">
                    ${formatPrice(totalPrice)}
                  </span>
                </div>`;  
}

export function setCategory(category, containerEl) {
  state.category = category;
  renderMenu(containerEl);
}

export function adjustQuantity(itemId, delta, containerEl) {
  const current = state.cart[itemId] || 0;
  const next = Math.max(0, current + delta);
  if (next === 0) {
    delete state.cart[itemId];
  } else {
    state.cart[itemId] = next;
  }
  renderMenu(containerEl);
  getCartSummary();
}

export function deleteCart(containerEl,cartListEl, cartCountEl, sumEl ){
  state.cart = {}
  renderMenu(containerEl)
  cartRender(cartListEl, cartCountEl, sumEl);
}

// whatsapp order build
export function buildWhatsAppOrderUrl(phoneNumber, customer = {}) {
  const selected = MENU_ITEMS.filter((item) => (state.cart[item.id] || 0) > 0);
  const customerName = (customer.name || '').trim();
  const customerNote = (customer.message || customer.notes || '').trim();

  if (selected.length === 0) {
    const greeting = customerName
      ? `Halo Dimsum Ummu Furqon, saya ${customerName}. Saya ingin bertanya tentang menu.`
      : 'Halo Dimsum Ummu Furqon, saya ingin bertanya tentang menu.';
    const fullText = customerNote ? `${greeting}\nCatatan: ${customerNote}` : greeting;
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(fullText)}`;
  }

  let total = 0;
  const lines = selected.map((item) => {
    const qty = state.cart[item.id];
    const subtotal = item.price * qty;
    total += subtotal;
    return `- ${item.name} x${qty} (${formatPrice(subtotal)})`;
  });

  const messageLines = [
    'Halo Dimsum Ummu Furqon, saya ingin memesan:',
    ...lines,
    `Total: ${formatPrice(total)}`,
  ];

  if (customerName) {
    messageLines.push('', `Nama: ${customerName}`);
  }
  if (customerNote) {
    messageLines.push(`Catatan: ${customerNote}`);
  }

  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(messageLines.join('\n'))}`;
}
