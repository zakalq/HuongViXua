/**
 * Hương Vị Xưa — Front-End App Engine (100% Tailwind CSS + Vanilla JavaScript)
 * Quản lý Header/Footer dùng chung, Modal Xem Nhanh, Drawer Giỏ Hàng & Yêu Thích,
 * Rút Thẻ Lộc Mùa Bánh, localStorage và hiệu ứng Scroll Reveal.
 */

(function () {
    const STORAGE_KEYS = {
        CART: 'hvx_cart_v1',
        VOUCHER: 'hvx_voucher_v1',
        WISHLIST: 'hvx_wishlist_v1',
        REVIEWS: 'hvx_reviews_v1',
        ORDERS: 'hvx_orders_v1',
        CONTACTS: 'hvx_contacts_v1'
    };

    const DATA = window.HVX_DATA;

    function escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str == null ? '' : String(str);
        return div.innerHTML;
    }

    function formatVnd(amount) {
        return new Intl.NumberFormat('vi-VN').format(Math.round(amount || 0)) + 'đ';
    }

    function formatDateVi(dateStr) {
        if (!dateStr) return '';
        const d = new Date(dateStr.replace(' ', 'T'));
        if (isNaN(d.getTime())) return dateStr;
        return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
    }

    function formatDateTimeVi(dateStr) {
        if (!dateStr) return '';
        const d = new Date(dateStr.replace(' ', 'T'));
        if (isNaN(d.getTime())) return dateStr;
        return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')} · ${formatDateVi(dateStr)}`;
    }

    function getQueryParam(name) {
        return new URLSearchParams(window.location.search).get(name) || '';
    }

    function getCurrentPage() {
        const path = window.location.pathname.replace(/\\/g, '/');
        return path.split('/').pop() || 'index.html';
    }

    function readStore(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch {
            return fallback;
        }
    }

    function writeStore(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
    }

    // ==================== MODAL & DRAWER HELPERS (PURE TAILWIND + JS) ====================
    function openModal(id) {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.remove('hidden');
        el.classList.add('flex');
        document.body.classList.add('overflow-hidden');
    }

    function closeModal(id) {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.add('hidden');
        el.classList.remove('flex');
        document.body.classList.remove('overflow-hidden');
    }

    function openDrawer(id) {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.remove('hidden');
        requestAnimationFrame(() => {
            el.querySelector('.drawer-backdrop')?.classList.remove('opacity-0');
            el.querySelector('.drawer-panel')?.classList.remove('translate-x-full');
        });
        document.body.classList.add('overflow-hidden');
    }

    function closeDrawer(id) {
        const el = document.getElementById(id);
        if (!el) return;
        el.querySelector('.drawer-backdrop')?.classList.add('opacity-0');
        el.querySelector('.drawer-panel')?.classList.add('translate-x-full');
        setTimeout(() => {
            el.classList.add('hidden');
            document.body.classList.remove('overflow-hidden');
        }, 280);
    }

    function closeAllOverlays() {
        ['searchModal', 'quickViewModal'].forEach(closeModal);
        ['miniCartDrawer', 'wishlistDrawer'].forEach(id => {
            const el = document.getElementById(id);
            if (el && !el.classList.contains('hidden')) closeDrawer(id);
        });
    }

    // ==================== WISHLIST ====================
    function getWishlist() {
        const list = readStore(STORAGE_KEYS.WISHLIST, []);
        return Array.isArray(list) ? list : [];
    }

    function isWishlisted(productId) {
        return getWishlist().includes(productId);
    }

    function toggleWishlist(productId) {
        let list = getWishlist();
        const product = DATA.products.find(p => p.id === productId);
        let added = false;
        if (list.includes(productId)) list = list.filter(id => id !== productId);
        else { list.unshift(productId); added = true; }
        writeStore(STORAGE_KEYS.WISHLIST, list);
        syncWishlistUI();
        if (product) {
            showToast(added ? `Đã lưu "${product.name}" vào danh sách yêu thích ♥` : `Đã bỏ "${product.name}" khỏi yêu thích.`, added);
        }
        return added;
    }

    function syncWishlistUI() {
        const ids = getWishlist();
        const badge = document.getElementById('navWishlistCount');
        if (badge) {
            badge.textContent = ids.length;
            badge.classList.toggle('hidden', ids.length === 0);
        }

        document.querySelectorAll('.js-wishlist-btn').forEach(btn => {
            const loved = ids.includes(btn.dataset.id);
            btn.classList.toggle('bg-crimson', loved);
            btn.classList.toggle('text-white', loved);
            btn.classList.toggle('border-crimson', loved);
            btn.classList.toggle('bg-cream-card/95', !loved);
            btn.classList.toggle('text-ink', !loved);
            const icon = btn.querySelector('i');
            if (icon) icon.className = loved ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
        });

        const body = document.getElementById('wishlistBody');
        const sub = document.getElementById('wishlistSubtitle');
        if (sub) sub.textContent = `${ids.length} thức bánh đã lưu`;
        if (!body) return;

        if (ids.length === 0) {
            body.innerHTML = `
                <div class="text-center py-14 px-4">
                    <i class="fa-regular fa-heart text-5xl text-gold/50"></i>
                    <p class="mt-4 mb-1 font-semibold text-ink">Chưa có món bánh yêu thích</p>
                    <p class="text-ink-muted text-sm mb-6">Bấm biểu tượng trái tim trên bất kỳ món bánh nào để lưu lại nhé!</p>
                    <a href="products.html" class="inline-flex items-center px-6 py-2.5 rounded-full bg-crimson text-white text-sm font-medium hover:bg-crimson-dark transition">Khám phá tiệm bánh</a>
                </div>
            `;
            return;
        }

        const products = ids.map(id => DATA.products.find(p => p.id === id)).filter(Boolean);
        body.innerHTML = `<div class="space-y-4">` + products.map(p => `
            <div class="flex gap-3 items-center pb-4 border-b border-crimson/10">
                <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" class="w-16 h-16 rounded-xl object-cover shrink-0">
                <div class="min-w-0 flex-1">
                    <a href="product-detail.html?slug=${encodeURIComponent(p.slug)}" class="font-semibold text-sm text-ink hover:text-crimson block truncate">${escapeHtml(p.name)}</a>
                    <div class="text-crimson font-bold text-sm mb-2">${formatVnd(p.price)}</div>
                    <div class="flex gap-2">
                        <button type="button" class="px-3 py-1 rounded-full bg-crimson text-white text-xs font-medium hover:bg-crimson-dark transition js-quick-add" data-id="${escapeHtml(p.id)}">+ Giỏ</button>
                        <button type="button" class="px-2.5 py-1 rounded-full border border-ink/20 text-ink-muted text-xs hover:border-crimson hover:text-crimson transition js-wishlist-btn" data-id="${escapeHtml(p.id)}">Bỏ lưu</button>
                    </div>
                </div>
            </div>
        `).join('') + `</div>`;
    }

    // ==================== QUICK-VIEW MODAL ====================
    function openQuickView(productId) {
        const product = DATA.products.find(p => p.id === productId);
        const mount = document.getElementById('quickViewBody');
        if (!product || !mount) return;

        const variants = product.variants || [{ label: product.weight, price: product.price }];
        const regionLabel = DATA.regions[product.region] || 'Việt Nam';

        mount.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div class="relative rounded-2xl overflow-hidden bg-cream-soft aspect-square">
                    <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" class="w-full h-full object-cover">
                    ${product.badge ? `<span class="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-crimson/90 text-gold-pale border border-gold-bright/30">${escapeHtml(product.badge)}</span>` : ''}
                </div>
                <div>
                    <span class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-cream-soft text-crimson border border-crimson/15 mb-2">
                        <i class="fa-solid fa-location-dot"></i>${escapeHtml(regionLabel)}
                    </span>
                    <h3 class="font-serif text-3xl font-bold text-crimson mb-1">${escapeHtml(product.name)}</h3>
                    <div class="text-sm mb-2 flex items-center gap-2">${renderStars(product.rating)} <span class="text-ink-muted text-xs">(${product.reviews_count} đánh giá)</span></div>
                    <div class="text-2xl font-bold text-crimson mb-3" id="qvPrice">${formatVnd(variants[0].price)}</div>
                    <p class="text-sm text-ink-muted mb-4">${escapeHtml(product.short_desc)}</p>

                    <div class="mb-4">
                        <div class="text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2">Chọn quy cách</div>
                        <div class="flex flex-wrap gap-2">
                            ${variants.map((v, idx) => `
                                <label class="cursor-pointer px-3 py-2 rounded-xl border text-xs font-semibold transition js-qv-label ${idx === 0 ? 'border-crimson bg-crimson-soft text-crimson' : 'border-crimson/15 bg-white text-ink hover:border-crimson'}">
                                    <input type="radio" name="qv_variant" value="${idx}" data-price="${v.price}" class="hidden js-qv-radio" ${idx === 0 ? 'checked' : ''}>
                                    ${escapeHtml(v.label)}
                                </label>
                            `).join('')}
                        </div>
                    </div>

                    ${product.tea_pairing ? `
                        <div class="p-3 rounded-xl bg-lotus-soft text-lotus text-xs mb-4">
                            <i class="fa-solid fa-mug-hot mr-1"></i>
                            <strong>Ghép trà ngon:</strong> ${escapeHtml(product.tea_pairing.tea)}
                        </div>
                    ` : ''}

                    <div class="flex flex-wrap gap-2">
                        <button type="button" class="flex-1 py-2.5 px-5 rounded-full bg-gradient-to-r from-crimson to-crimson-dark text-white text-sm font-medium hover:shadow-lg transition btn-shimmer" id="qvAddBtn">
                            <i class="fa-solid fa-bag-shopping mr-1.5"></i>Thêm vào giỏ bánh
                        </button>
                        <a href="product-detail.html?slug=${encodeURIComponent(product.slug)}" class="py-2.5 px-4 rounded-full border border-crimson text-crimson text-sm font-medium hover:bg-crimson hover:text-white transition">Chi tiết</a>
                    </div>
                </div>
            </div>
        `;

        mount.querySelectorAll('.js-qv-radio').forEach(radio => {
            radio.addEventListener('change', () => {
                mount.querySelectorAll('.js-qv-label').forEach(l => {
                    l.classList.remove('border-crimson', 'bg-crimson-soft', 'text-crimson');
                    l.classList.add('border-crimson/15', 'bg-white', 'text-ink');
                });
                const activeLbl = radio.closest('.js-qv-label');
                activeLbl?.classList.remove('border-crimson/15', 'bg-white', 'text-ink');
                activeLbl?.classList.add('border-crimson', 'bg-crimson-soft', 'text-crimson');
                document.getElementById('qvPrice').textContent = formatVnd(Number(radio.dataset.price));
            });
        });

        document.getElementById('qvAddBtn').addEventListener('click', () => {
            const checked = mount.querySelector('.js-qv-radio:checked');
            const vIdx = checked ? parseInt(checked.value, 10) : 0;
            closeModal('quickViewModal');
            addToCart(product.id, vIdx, 1, true);
        });

        openModal('quickViewModal');
    }

    // ==================== REVIEWS, ORDERS, CONTACTS ====================
    function getAllReviews() {
        const saved = readStore(STORAGE_KEYS.REVIEWS, null);
        return Array.isArray(saved) ? saved : DATA.defaultReviews.slice();
    }
    // Gửi bản sao lên DB khi chạy qua server.js; mở file:// thì bỏ qua, vẫn dùng localStorage.
    function sync(path, body) {
        try { fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).catch(() => {}); } catch {}
    }
    function addReview(review) {
        sync('/api/reviews', review);
        const list = getAllReviews();
        list.unshift(review);
        writeStore(STORAGE_KEYS.REVIEWS, list);
        return list;
    }
    function getAllOrders() {
        const saved = readStore(STORAGE_KEYS.ORDERS, null);
        return Array.isArray(saved) ? saved : DATA.defaultOrders.slice();
    }
    function saveOrder(order) {
        const list = getAllOrders();
        list.unshift(order);
        writeStore(STORAGE_KEYS.ORDERS, list);
        return order;
    }
    // Server tính lại giá và cấp mã đơn; offline (file://) thì dùng đơn dựng ở trình duyệt.
    async function placeOrder(payload, localOrder) {
        let order = localOrder;
        try {
            const res = await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
            if (res.ok) order = (await res.json()).order;
            else if (res.status === 400) throw new Error((await res.json()).error);
        } catch (e) { if (e instanceof TypeError === false) throw e; }
        return saveOrder(order);
    }
    function saveContact(entry) {
        sync('/api/contacts', entry);
        const list = readStore(STORAGE_KEYS.CONTACTS, []);
        list.unshift(entry);
        writeStore(STORAGE_KEYS.CONTACTS, list);
    }

    // ==================== CART ====================
    function getCartItems() {
        const items = readStore(STORAGE_KEYS.CART, []);
        return Array.isArray(items) ? items : [];
    }
    function saveCartItems(items) { writeStore(STORAGE_KEYS.CART, items); }
    function getVoucherCode() { return readStore(STORAGE_KEYS.VOUCHER, null); }
    function setVoucherCode(code) { writeStore(STORAGE_KEYS.VOUCHER, code); }

    function getCartSummary() {
        const items = getCartItems();
        let subtotal = 0, count = 0;
        items.forEach(item => {
            const qty = Math.max(1, parseInt(item.quantity, 10) || 1);
            subtotal += (parseInt(item.price, 10) || 0) * qty;
            count += qty;
        });

        const threshold = DATA.site.freeShippingThreshold;
        const shipping = (subtotal === 0 || subtotal >= threshold) ? 0 : DATA.site.defaultShippingFee;
        let discount = 0, appliedVoucher = null;
        const code = getVoucherCode();
        if (code && DATA.vouchers[code]) {
            const v = DATA.vouchers[code];
            if (subtotal >= v.min_order) {
                appliedVoucher = v;
                if (v.type === 'percent') discount = Math.min(Math.round(subtotal * v.value / 100), v.max_discount);
                else if (v.type === 'fixed') discount = Math.min(v.value, subtotal);
                else if (v.type === 'shipping') discount = shipping;
            }
        }
        return {
            items, count, subtotal, shipping, discount,
            total: Math.max(0, subtotal + shipping - discount),
            voucher: appliedVoucher,
            free_ship_left: Math.max(0, threshold - subtotal)
        };
    }

    function addToCart(productId, variantIndex = 0, quantity = 1, openCartDrawer = false) {
        const product = DATA.products.find(p => p.id === productId);
        if (!product) return { ok: false, message: 'Không tìm thấy sản phẩm.' };
        const variants = product.variants || [];
        const variant = variants[variantIndex] || variants[0] || { label: product.weight, price: product.price };
        const key = `${product.id}_${variant.label}`;
        const qty = Math.max(1, Math.min(99, parseInt(quantity, 10) || 1));

        const items = getCartItems();
        const existing = items.find(i => i.key === key);
        if (existing) existing.quantity = Math.min(99, existing.quantity + qty);
        else {
            items.push({
                key, product_id: product.id, slug: product.slug, name: product.name,
                variant: variant.label, price: parseInt(variant.price, 10),
                quantity: qty, image: product.image, is_custom: false
            });
        }
        saveCartItems(items);
        syncMiniCart();
        showToast(`Đã thêm "${product.name}" vào giỏ bánh!`, true);
        if (openCartDrawer) openDrawer('miniCartDrawer');
        return { ok: true };
    }

    function addCustomGiftBox({ boxType, boxStyle, includeTea, cardMessage, cardSender, cakeIds }) {
        const required = boxType === '6' ? 6 : 4;
        if (!Array.isArray(cakeIds) || cakeIds.length !== required) {
            return { ok: false, message: `Vui lòng chọn đủ ${required} vị bánh cho hộp quà.` };
        }
        let cakesSum = 0;
        const counts = {};
        for (const id of cakeIds) {
            const p = DATA.products.find(x => x.id === id);
            if (!p) return { ok: false, message: 'Có vị bánh không hợp lệ.' };
            cakesSum += p.price;
            counts[p.name] = (counts[p.name] || 0) + 1;
        }
        const unitPrice = cakesSum + (required === 6 ? 110000 : 85000) + (includeTea ? 95000 : 0);
        const parts = Object.entries(counts).map(([name, qty]) => `${qty}× ${name}`);
        let details = `Vỏ hộp: ${boxStyle} · Bánh: ${parts.join(', ')}`;
        if (includeTea) details += ' · Kèm 50g Trà Sen Tây Hồ';
        if (cardMessage.trim()) {
            details += ` · Thiệp: "${cardMessage.trim().slice(0, 120)}"`;
            if (cardSender.trim()) details += ` (${cardSender.trim().slice(0, 40)})`;
        }
        const items = getCartItems();
        items.push({
            key: 'GIFT_' + Date.now(), product_id: 'CUSTOM-GIFT', slug: 'gift-box',
            name: `Hộp Quà Tự Chọn ${required} Bánh (${boxStyle})`,
            variant: details, price: unitPrice, quantity: 1,
            image: 'assets/images/hop-qua.jpg', is_custom: true,
            box_type: required === 6 ? '6' : '4', include_tea: !!includeTea, cake_ids: cakeIds.slice()
        });
        saveCartItems(items);
        syncMiniCart();
        return { ok: true, message: 'Tuyệt vời! Hộp quà tự thiết kế đã được thêm vào giỏ.' };
    }

    function updateCartQty(key, qty) {
        let items = getCartItems();
        const n = parseInt(qty, 10) || 0;
        if (n <= 0) items = items.filter(i => i.key !== key);
        else { const t = items.find(i => i.key === key); if (t) t.quantity = Math.min(99, n); }
        saveCartItems(items);
        syncMiniCart();
    }

    function removeFromCart(key) {
        saveCartItems(getCartItems().filter(i => i.key !== key));
        syncMiniCart();
        showToast('Đã xóa sản phẩm khỏi giỏ hàng.', true);
    }

    function clearCart() {
        saveCartItems([]);
        setVoucherCode(null);
        syncMiniCart();
    }

    function applyVoucher(rawCode) {
        const code = (rawCode || '').trim().toUpperCase();
        if (!code) { setVoucherCode(null); return { ok: true, message: 'Đã gỡ mã ưu đãi.' }; }
        const v = DATA.vouchers[code];
        if (!v) return { ok: false, message: `Mã ưu đãi "${code}" không tồn tại hoặc đã hết hạn.` };
        if (getCartSummary().subtotal < v.min_order) {
            return { ok: false, message: `Mã ${code} áp dụng cho đơn tối thiểu ${formatVnd(v.min_order)}.` };
        }
        setVoucherCode(code);
        return { ok: true, message: `Áp dụng thành công mã ${code}: ${v.label}` };
    }

    // ==================== UI RENDERERS (PURE TAILWIND) ====================
    function renderStars(rating) {
        let html = `<span class="inline-flex items-center gap-0.5 text-amber-500 text-xs" aria-label="Đánh giá ${Number(rating).toFixed(1)} trên 5 sao">`;
        for (let i = 1; i <= 5; i++) {
            if (rating >= i) html += '<i class="fa-solid fa-star"></i>';
            else if (rating >= i - 0.5) html += '<i class="fa-solid fa-star-half-stroke"></i>';
            else html += '<i class="fa-regular fa-star"></i>';
        }
        return html + '</span>';
    }

    function renderProductCard(product) {
        const discountPct = (product.old_price && product.old_price > product.price)
            ? Math.round((1 - product.price / product.old_price) * 100) : 0;
        const catLabel = DATA.categories[product.category] || 'Bánh Truyền Thống';
        const regionLabel = DATA.regions[product.region] || 'Việt Nam';
        const loved = isWishlisted(product.id);

        return `
            <article class="group bg-cream-card border border-crimson/15 rounded-3xl overflow-hidden flex flex-col h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-heritage-hover hover:border-gold/50">
                <div class="relative aspect-square overflow-hidden bg-cream-soft">
                    <a href="product-detail.html?slug=${encodeURIComponent(product.slug)}" class="block w-full h-full">
                        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                    </a>
                    ${product.badge ? `<span class="absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide bg-gradient-to-r from-crimson/95 to-crimson-dark/95 text-gold-pale border border-gold-bright/35 backdrop-blur-sm">${escapeHtml(product.badge)}</span>` : ''}
                    <span class="absolute bottom-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-cream-card/90 backdrop-blur-sm text-ink shadow-sm">
                        <i class="fa-solid fa-location-dot text-crimson mr-1"></i>${escapeHtml(regionLabel)}
                    </span>
                    <div class="absolute top-3.5 right-3.5 flex flex-col gap-2">
                        <button type="button" class="w-9 h-9 rounded-full border shadow-md backdrop-blur-sm flex items-center justify-center text-sm transition hover:scale-110 hover:bg-crimson hover:text-white hover:border-crimson js-wishlist-btn ${loved ? 'bg-crimson text-white border-crimson' : 'bg-cream-card/95 text-ink border-crimson/15'}" data-id="${escapeHtml(product.id)}" title="Lưu yêu thích">
                            <i class="${loved ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                        </button>
                        <button type="button" class="w-9 h-9 rounded-full border border-crimson/15 bg-cream-card/95 text-ink shadow-md backdrop-blur-sm flex items-center justify-center text-sm transition hover:scale-110 hover:bg-crimson hover:text-white hover:border-crimson js-quick-view" data-id="${escapeHtml(product.id)}" title="Xem nhanh">
                            <i class="fa-regular fa-eye"></i>
                        </button>
                    </div>
                </div>

                <div class="p-5 flex flex-col flex-1">
                    <div class="flex items-center justify-between gap-2 text-xs text-ink-muted mb-1.5">
                        <span class="truncate">${escapeHtml(catLabel)}</span>
                        <span class="shrink-0 flex items-center gap-1">${renderStars(product.rating)} <span>(${product.reviews_count})</span></span>
                    </div>
                    <h3 class="mb-2">
                        <a href="product-detail.html?slug=${encodeURIComponent(product.slug)}" class="font-serif text-[1.38rem] font-bold leading-snug text-ink hover:text-crimson transition">
                            ${escapeHtml(product.name)}
                        </a>
                    </h3>
                    <p class="text-xs text-ink-muted mb-4 flex-1 line-clamp-2 leading-relaxed">${escapeHtml(product.short_desc)}</p>

                    <div class="flex items-center justify-between gap-2 pt-3 border-t border-crimson/10 mt-auto">
                        <div>
                            <div class="flex items-center gap-1.5">
                                <span class="font-bold text-lg text-crimson leading-none">${formatVnd(product.price)}</span>
                                ${discountPct > 0 ? `<span class="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300">-${discountPct}%</span>` : ''}
                            </div>
                            ${product.old_price
                                ? `<div class="text-xs text-ink-muted line-through mt-0.5">${formatVnd(product.old_price)}</div>`
                                : `<div class="text-xs text-ink-muted mt-0.5">${escapeHtml(product.weight)}</div>`}
                        </div>
                        <button type="button" class="px-4 py-2 rounded-full bg-gradient-to-r from-crimson to-crimson-dark text-white text-xs font-semibold hover:shadow-lg transition btn-shimmer js-quick-add" data-id="${escapeHtml(product.id)}">
                            <i class="fa-solid fa-bag-shopping mr-1"></i>Thêm
                        </button>
                    </div>
                </div>
            </article>
        `;
    }

    function showToast(message, ok = true) {
        const container = document.getElementById('toastContainer');
        if (!container) return;
        const el = document.createElement('div');
        el.className = `animate-pop flex items-center gap-2.5 px-4 py-3 rounded-2xl text-white text-sm shadow-xl border border-gold-bright/30 ${ok ? 'bg-lotus' : 'bg-crimson'}`;
        el.innerHTML = `
            <i class="fa-solid ${ok ? 'fa-circle-check text-gold-bright' : 'fa-circle-exclamation'}"></i>
            <span class="flex-1">${escapeHtml(message)}</span>
            <button type="button" class="text-white/70 hover:text-white ml-2" aria-label="Đóng">&times;</button>
        `;
        el.querySelector('button').addEventListener('click', () => el.remove());
        container.appendChild(el);
        setTimeout(() => {
            el.classList.add('opacity-0', 'transition-opacity', 'duration-300');
            setTimeout(() => el.remove(), 300);
        }, 3200);
    }

    function syncMiniCart() {
        const cart = getCartSummary();
        const badge = document.getElementById('navCartCount');
        const subtitle = document.getElementById('miniCartSubtitle');
        const body = document.getElementById('miniCartBody');
        const subtotalEl = document.getElementById('miniCartSubtotal');
        const freeShipEl = document.getElementById('miniCartFreeShip');
        const checkoutBtn = document.getElementById('miniCartCheckoutBtn');

        if (badge) badge.textContent = cart.count;
        if (subtitle) subtitle.textContent = `${cart.count} món bánh trong giỏ`;
        if (subtotalEl) subtotalEl.textContent = formatVnd(cart.subtotal);
        if (checkoutBtn) {
            checkoutBtn.classList.toggle('pointer-events-none', cart.items.length === 0);
            checkoutBtn.classList.toggle('opacity-50', cart.items.length === 0);
        }

        if (freeShipEl) {
            const threshold = DATA.site.freeShippingThreshold;
            if (cart.subtotal >= threshold) {
                freeShipEl.innerHTML = `<div class="text-emerald-700 font-medium text-xs"><i class="fa-solid fa-circle-check mr-1"></i>Tuyệt vời! Đơn hàng đã được <strong>miễn phí vận chuyển</strong>.</div>`;
            } else {
                const pct = Math.min(100, Math.round((cart.subtotal / threshold) * 100));
                freeShipEl.innerHTML = `
                    <div class="text-ink-muted text-xs">Mua thêm <strong class="text-crimson">${formatVnd(cart.free_ship_left)}</strong> để được <strong>miễn phí vận chuyển</strong>.</div>
                    <div class="w-full h-1.5 bg-crimson/15 rounded-full overflow-hidden mt-1.5"><div class="h-full bg-crimson rounded-full transition-all duration-300" style="width:${pct}%"></div></div>
                `;
            }
        }

        if (!body) return;
        if (cart.items.length === 0) {
            body.innerHTML = `
                <div class="text-center py-14 px-4">
                    <i class="fa-solid fa-bag-shopping text-5xl text-gold/50"></i>
                    <p class="mt-4 mb-1 font-semibold text-ink">Giỏ bánh của bạn đang trống</p>
                    <p class="text-ink-muted text-sm mb-6">Hãy khám phá những thức bánh cổ truyền mới ra lò hôm nay nhé!</p>
                    <a href="products.html" class="inline-flex items-center px-6 py-2.5 rounded-full bg-crimson text-white text-sm font-medium hover:bg-crimson-dark transition">Khám phá tiệm bánh</a>
                </div>
            `;
            return;
        }

        body.innerHTML = `<div class="space-y-4">` + cart.items.map(item => `
            <div class="flex gap-3 items-start pb-4 border-b border-crimson/10">
                <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" class="w-16 h-16 rounded-xl object-cover shrink-0">
                <div class="min-w-0 flex-1">
                    <h6 class="font-semibold text-sm text-ink truncate">${escapeHtml(item.name)}</h6>
                    <p class="text-ink-muted text-xs line-clamp-2 mb-1.5">${escapeHtml(item.variant)}</p>
                    <div class="flex justify-between items-center">
                        <span class="font-bold text-crimson text-xs">${formatVnd(item.price)} × ${item.quantity}</span>
                        <button type="button" class="text-ink-muted hover:text-crimson text-xs transition js-mini-remove" data-key="${escapeHtml(item.key)}" title="Xóa">
                            <i class="fa-regular fa-trash-can"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('') + `</div>`;
    }

    function initScrollReveal() {
        const els = document.querySelectorAll('.reveal');
        if (!els.length) return;
        if (!('IntersectionObserver' in window)) {
            els.forEach(el => el.classList.add('is-visible'));
            return;
        }
        const obs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        els.forEach(el => obs.observe(el));
    }

    // ==================== HEADER & FOOTER LAYOUT (PURE TAILWIND) ====================
    function injectLayout() {
        const page = getCurrentPage();
        const navCls = (active) =>
            `px-3.5 py-2 rounded-full text-sm font-medium transition ${active ? 'bg-crimson-soft text-crimson font-semibold' : 'text-ink hover:bg-crimson-soft hover:text-crimson'}`;

        // Chia trang một danh sách <li>/<a> đã vẽ sẵn; pager là phần tử chứa nút ‹ ›.
        function paginate(items, pager, perPage, dark = false) {
            const totalPages = Math.ceil(items.length / perPage);
            if (!pager || totalPages <= 1) return;
            let page = 1;
            const btn = "w-7 h-7 rounded-full border transition disabled:opacity-30 disabled:pointer-events-none " + (dark
                ? "border-gold-bright/40 text-gold-bright hover:bg-gold-bright hover:text-ink"
                : "border-gold/50 text-crimson hover:bg-crimson hover:text-white");
            pager.innerHTML = `
                <button type="button" data-dir="-1" class="${btn}" aria-label="Trang trước"><i class="fa-solid fa-chevron-left"></i></button>
                <span data-page-label class="text-xs ${dark ? "text-white/70" : "text-ink-muted"}"></span>
                <button type="button" data-dir="1" class="${btn}" aria-label="Trang sau"><i class="fa-solid fa-chevron-right"></i></button>`;
            const render = () => {
                items.forEach((el, i) => el.classList.toggle("hidden", Math.floor(i / perPage) + 1 !== page));
                pager.querySelector("[data-page-label]").textContent = `${page} / ${totalPages}`;
                pager.querySelector("[data-dir=\"-1\"]").disabled = page === 1;
                pager.querySelector("[data-dir=\"1\"]").disabled = page === totalPages;
            };
            pager.addEventListener("click", (e) => {
                const b = e.target.closest("button[data-dir]");
                if (!b) return;
                e.preventDefault();
                page = Math.min(totalPages, Math.max(1, page + Number(b.dataset.dir)));
                render();
            });
            render();
        }

        const catMenuHtml = Object.entries(DATA.categories)
            .map(([k, label]) => `<a class="js-nav-cat block px-3 py-2 rounded-lg text-sm text-ink hover:bg-crimson-soft hover:text-crimson transition" href="products.html?category=${encodeURIComponent(k)}">${escapeHtml(label)}</a>`)
            .join('');

        const headerMount = document.getElementById('site-header-mount');
        if (headerMount) {
            headerMount.innerHTML = `
                <!-- Thanh thông báo trên cùng -->
                <div class="bg-gradient-to-r from-crimson-deep via-crimson to-crimson-deep text-cream text-xs py-2 border-b border-gold-bright/25">
                    <div class="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-center md:justify-between gap-2">
                        <span>
                            <i class="fa-solid fa-sparkles text-gold-bright mr-1"></i>
                            Miễn phí giao hàng toàn quốc từ <strong>${formatVnd(DATA.site.freeShippingThreshold)}</strong> · Mã
                            <strong class="px-2 py-0.5 rounded border border-dashed border-gold-bright bg-gold-bright/20 text-gold-bright tracking-wider">HUONGXUA10</strong> giảm ngay 10%
                        </span>
                        <div class="hidden md:flex items-center gap-3 text-cream/90">
                            <a href="order-tracking.html" class="hover:text-gold-bright transition"><i class="fa-solid fa-truck-fast mr-1"></i>Tra cứu đơn hàng</a>
                            <span class="opacity-40">|</span>
                            <a href="tel:0904868986" class="hover:text-gold-bright transition"><i class="fa-solid fa-phone mr-1"></i>${escapeHtml(DATA.site.phone)}</a>
                        </div>
                    </div>
                </div>

                <!-- Header dính trên cùng -->
                <header id="siteHeader" class="sticky top-0 z-40 bg-cream/90 backdrop-blur-md border-b border-crimson/15 transition-shadow">
                    <div class="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
                        <!-- Logo -->
                        <a href="index.html" class="group flex items-center gap-2.5 shrink-0">
                            <span class="w-11 h-11 rounded-xl border-2 border-crimson bg-gradient-to-br from-white to-cream-soft shadow-sm flex items-center justify-center text-center font-serif font-bold text-[10px] leading-tight tracking-wider text-crimson ring-2 ring-inset ring-gold/40 transition-transform group-hover:-rotate-3">
                                HƯƠNG<br>XƯA
                            </span>
                            <span class="hidden sm:flex flex-col leading-none">
                                <span class="font-serif text-2xl font-bold text-crimson tracking-wide">${escapeHtml(DATA.site.name)}</span>
                                <span class="text-[10px] uppercase tracking-[0.16em] text-ink-muted mt-0.5">Bánh Cổ Truyền · Từ 1986</span>
                            </span>
                        </a>

                        <!-- Menu Desktop -->
                        <nav class="hidden lg:flex items-center gap-1">
                            <a href="index.html" class="${navCls(page === 'index.html')}">Trang chủ</a>

                            <!-- Dropdown Tiệm Bánh -->
                            <div class="relative group">
                                <a href="products.html" class="${navCls(page === 'products.html' || page === 'product-detail.html')} inline-flex items-center gap-1.5">
                                    Tiệm Bánh <i class="fa-solid fa-chevron-down text-[10px] transition-transform group-hover:rotate-180"></i>
                                </a>
                                <div class="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute left-0 top-full pt-2 w-64 z-50">
                                    <div class="bg-cream-card rounded-2xl shadow-xl border border-gold/40 p-2 space-y-0.5">
                                        <a href="products.html" class="block px-3 py-2 rounded-lg text-sm font-semibold text-crimson hover:bg-crimson-soft transition">
                                            <i class="fa-solid fa-grip text-gold mr-2"></i>Tất cả bánh truyền thống
                                        </a>
                                        <hr class="my-1.5 border-crimson/10">
                                        ${catMenuHtml}
                                        <div id="navCatPager" class="flex items-center justify-center gap-3 py-1"></div>
                                        <hr class="my-1.5 border-crimson/10">
                                        <div class="px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-ink-muted">Theo Vùng Miền</div>
                                        <a href="products.html?region=bac" class="block px-3 py-1.5 rounded-lg text-sm text-ink hover:bg-crimson-soft hover:text-crimson transition">Hương vị Bắc Bộ</a>
                                        <a href="products.html?region=trung" class="block px-3 py-1.5 rounded-lg text-sm text-ink hover:bg-crimson-soft hover:text-crimson transition">Tinh hoa Trung Bộ</a>
                                        <a href="products.html?region=nam" class="block px-3 py-1.5 rounded-lg text-sm text-ink hover:bg-crimson-soft hover:text-crimson transition">Đặc sản Nam Bộ</a>
                                    </div>
                                </div>
                            </div>

                            <a href="gift-box.html" class="px-4 py-2 rounded-full text-sm font-medium border border-gold/60 transition ${page === 'gift-box.html' ? 'bg-crimson text-white border-crimson' : 'bg-gold-pale/60 text-crimson hover:bg-crimson hover:text-white hover:border-crimson'}">
                                <i class="fa-solid fa-gift mr-1.5"></i>Tự Chọn Hộp Quà
                            </a>
                            <a href="about.html" class="${navCls(page === 'about.html')}">Câu Chuyện</a>
                            <a href="blog.html" class="${navCls(page === 'blog.html' || page === 'blog-detail.html')}">Chuyện Nghề</a>
                            <a href="contact.html" class="${navCls(page === 'contact.html')}">Liên Hệ</a>
                        </nav>

                        <!-- Action Icons -->
                        <div class="flex items-center gap-2">
                            <button type="button" id="btnOpenSearch" class="w-10 h-10 rounded-full bg-white border border-crimson/15 text-ink flex items-center justify-center hover:border-crimson hover:text-crimson hover:bg-crimson-soft transition" aria-label="Tìm kiếm">
                                <i class="fa-solid fa-magnifying-glass text-sm"></i>
                            </button>
                            <button type="button" id="btnOpenWishlist" class="relative w-10 h-10 rounded-full bg-white border border-crimson/15 text-ink flex items-center justify-center hover:border-crimson hover:text-crimson hover:bg-crimson-soft transition" aria-label="Bánh yêu thích" title="Bánh yêu thích">
                                <i class="fa-regular fa-heart text-sm"></i>
                                <span id="navWishlistCount" class="hidden absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-crimson text-white text-[10px] font-bold flex items-center justify-center border-2 border-cream">0</span>
                            </button>
                            <a href="login.html" id="navAccount" class="h-10 px-3 rounded-full bg-white border border-crimson/15 text-ink inline-flex items-center gap-2 text-sm hover:border-crimson hover:text-crimson hover:bg-crimson-soft transition" aria-label="Tài khoản">
                                <i class="fa-regular fa-user"></i><span id="navAccountLabel" class="hidden md:inline">Đăng nhập</span>
                            </a>
                            <button type="button" id="btnOpenCart" class="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-gradient-to-r from-crimson to-crimson-dark text-white text-sm font-medium border border-gold-bright/30 hover:shadow-lg transition">
                                <i class="fa-solid fa-bag-shopping"></i>
                                <span class="hidden sm:inline">Giỏ bánh</span>
                                <span id="navCartCount" class="min-w-[20px] h-5 px-1.5 rounded-full bg-gold-bright text-ink text-xs font-bold inline-flex items-center justify-center">0</span>
                            </button>
                            <button type="button" id="btnMobileMenu" class="lg:hidden w-10 h-10 rounded-xl border border-crimson/20 text-crimson flex items-center justify-center text-lg" aria-label="Mở menu">
                                <i class="fa-solid fa-bars"></i>
                            </button>
                        </div>
                    </div>

                    <!-- Mobile Menu -->
                    <div id="mobileNavPanel" class="hidden lg:hidden border-t border-crimson/10 bg-cream-card px-4 py-4 space-y-1.5">
                        <a href="index.html" class="block px-4 py-2.5 rounded-xl text-sm font-medium ${page === 'index.html' ? 'bg-crimson-soft text-crimson font-semibold' : 'text-ink'}">Trang chủ</a>
                        <a href="products.html" class="block px-4 py-2.5 rounded-xl text-sm font-medium ${page === 'products.html' ? 'bg-crimson-soft text-crimson font-semibold' : 'text-ink'}">Tiệm Bánh (Tất cả)</a>
                        <a href="gift-box.html" class="block px-4 py-2.5 rounded-xl text-sm font-semibold text-crimson bg-gold-pale/60"><i class="fa-solid fa-gift mr-1.5"></i>Tự Chọn Hộp Quà</a>
                        <a href="about.html" class="block px-4 py-2.5 rounded-xl text-sm font-medium ${page === 'about.html' ? 'bg-crimson-soft text-crimson font-semibold' : 'text-ink'}">Câu Chuyện</a>
                        <a href="blog.html" class="block px-4 py-2.5 rounded-xl text-sm font-medium ${page === 'blog.html' ? 'bg-crimson-soft text-crimson font-semibold' : 'text-ink'}">Chuyện Nghề</a>
                        <a href="order-tracking.html" class="block px-4 py-2.5 rounded-xl text-sm font-medium ${page === 'order-tracking.html' ? 'bg-crimson-soft text-crimson font-semibold' : 'text-ink'}">Tra cứu đơn hàng</a>
                        <a href="contact.html" class="block px-4 py-2.5 rounded-xl text-sm font-medium ${page === 'contact.html' ? 'bg-crimson-soft text-crimson font-semibold' : 'text-ink'}">Liên Hệ</a>
                    </div>
                </header>

                <!-- Search Modal -->
                <div id="searchModal" class="hidden fixed inset-0 z-50 items-center justify-center p-4 bg-ink/60 backdrop-blur-sm js-overlay-backdrop">
                    <div class="animate-pop bg-cream-card border border-gold/40 rounded-3xl w-full max-w-2xl p-6 shadow-2xl">
                        <div class="flex items-center justify-between mb-4">
                            <h5 class="font-serif text-2xl font-bold text-crimson">Tìm kiếm thức bánh cổ truyền</h5>
                            <button type="button" class="w-9 h-9 rounded-full hover:bg-crimson-soft text-ink-muted hover:text-crimson transition js-close-overlay"><i class="fa-solid fa-xmark"></i></button>
                        </div>
                        <form action="products.html" method="get" class="flex flex-col sm:flex-row gap-2">
                            <input type="text" name="q" class="flex-1 px-4 py-3 rounded-xl border border-crimson/25 bg-white text-sm focus:outline-none focus:border-crimson focus:ring-2 focus:ring-crimson/15" placeholder="Nhập tên bánh: Bánh chưng, bánh cốm, bánh pía, hạt sen...">
                            <button type="submit" class="px-6 py-3 rounded-xl bg-crimson text-white text-sm font-semibold hover:bg-crimson-dark transition"><i class="fa-solid fa-magnifying-glass mr-1.5"></i>Tìm ngay</button>
                        </form>
                        <div class="mt-4 flex flex-wrap items-center gap-2 text-xs">
                            <span class="text-ink-muted">Gợi ý:</span>
                            <a href="products.html?q=B%C3%A1nh%20ch%C6%B0ng" class="px-3 py-1 rounded-full bg-cream-soft text-ink hover:bg-crimson hover:text-white transition">Bánh chưng</a>
                            <a href="products.html?q=H%E1%BA%A1t%20sen" class="px-3 py-1 rounded-full bg-cream-soft text-ink hover:bg-crimson hover:text-white transition">Hạt sen</a>
                            <a href="products.html?q=C%E1%BB%91m" class="px-3 py-1 rounded-full bg-cream-soft text-ink hover:bg-crimson hover:text-white transition">Bánh cốm</a>
                            <a href="products.html?q=P%C3%ADa" class="px-3 py-1 rounded-full bg-cream-soft text-ink hover:bg-crimson hover:text-white transition">Bánh Pía</a>
                        </div>
                    </div>
                </div>

                <!-- Quick-View Modal -->
                <div id="quickViewModal" class="hidden fixed inset-0 z-50 items-center justify-center p-4 bg-ink/60 backdrop-blur-sm js-overlay-backdrop">
                    <div class="animate-pop bg-cream-card border border-gold/40 rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 shadow-2xl">
                        <div class="flex items-center justify-between mb-4">
                            <span class="text-xs font-bold uppercase tracking-[0.18em] text-crimson"><i class="fa-solid fa-sparkles mr-1 text-gold"></i>Xem Nhanh Thức Bánh</span>
                            <button type="button" class="w-9 h-9 rounded-full hover:bg-crimson-soft text-ink-muted hover:text-crimson transition js-close-overlay"><i class="fa-solid fa-xmark"></i></button>
                        </div>
                        <div id="quickViewBody"></div>
                    </div>
                </div>

                <!-- Wishlist Drawer -->
                <div id="wishlistDrawer" class="hidden fixed inset-0 z-50">
                    <div class="drawer-backdrop fixed inset-0 bg-ink/50 backdrop-blur-xs opacity-0 transition-opacity duration-300 js-close-overlay"></div>
                    <aside class="drawer-panel fixed right-0 top-0 bottom-0 w-full max-w-md bg-cream shadow-2xl translate-x-full transition-transform duration-300 flex flex-col">
                        <div class="p-5 border-b border-crimson/15 flex items-center justify-between bg-cream-card">
                            <div>
                                <h5 class="font-serif text-2xl font-bold text-crimson">Bánh Yêu Thích</h5>
                                <p class="text-xs text-ink-muted" id="wishlistSubtitle">0 thức bánh đã lưu</p>
                            </div>
                            <button type="button" class="w-9 h-9 rounded-full hover:bg-crimson-soft text-ink-muted hover:text-crimson transition js-close-overlay"><i class="fa-solid fa-xmark"></i></button>
                        </div>
                        <div class="flex-1 overflow-y-auto p-5" id="wishlistBody"></div>
                    </aside>
                </div>

                <!-- Mini-Cart Drawer -->
                <div id="miniCartDrawer" class="hidden fixed inset-0 z-50">
                    <div class="drawer-backdrop fixed inset-0 bg-ink/50 backdrop-blur-xs opacity-0 transition-opacity duration-300 js-close-overlay"></div>
                    <aside class="drawer-panel fixed right-0 top-0 bottom-0 w-full max-w-md bg-cream shadow-2xl translate-x-full transition-transform duration-300 flex flex-col">
                        <div class="p-5 border-b border-crimson/15 flex items-center justify-between bg-cream-card">
                            <div>
                                <h5 class="font-serif text-2xl font-bold text-crimson">Giỏ Bánh Của Bạn</h5>
                                <p class="text-xs text-ink-muted" id="miniCartSubtitle">0 món bánh trong giỏ</p>
                            </div>
                            <button type="button" class="w-9 h-9 rounded-full hover:bg-crimson-soft text-ink-muted hover:text-crimson transition js-close-overlay"><i class="fa-solid fa-xmark"></i></button>
                        </div>
                        <div class="px-5 py-3 bg-cream-soft border-b border-crimson/10" id="miniCartFreeShip"></div>
                        <div class="flex-1 overflow-y-auto p-5" id="miniCartBody"></div>
                        <div class="p-5 border-t border-crimson/15 bg-white space-y-3">
                            <div class="flex justify-between items-center">
                                <span class="text-sm text-ink-muted">Tạm tính</span>
                                <span class="text-xl font-bold text-crimson" id="miniCartSubtotal">0đ</span>
                            </div>
                            <a href="checkout.html" id="miniCartCheckoutBtn" class="block w-full text-center py-3 rounded-full bg-gradient-to-r from-crimson to-crimson-dark text-white text-sm font-semibold hover:shadow-lg transition">
                                Tiến hành đặt hàng <i class="fa-solid fa-arrow-right ml-1"></i>
                            </a>
                            <a href="cart.html" class="block w-full text-center py-2.5 rounded-full border border-crimson text-crimson text-sm font-semibold hover:bg-crimson hover:text-white transition">
                                Xem giỏ hàng chi tiết
                            </a>
                        </div>
                    </aside>
                </div>

                <!-- Toast Container -->
                <div id="toastContainer" class="fixed bottom-5 right-5 z-[60] flex flex-col gap-2 max-w-sm"></div>
            `;
        }

        paginate([...document.querySelectorAll('.js-nav-cat')], document.getElementById('navCatPager'), 8);

        const footerMount = document.getElementById('site-footer-mount');
        if (footerMount) {
            const catLinks = Object.entries(DATA.categories)
                .map(([k, label]) => `<li class="js-foot-cat"><a href="products.html?category=${encodeURIComponent(k)}" class="hover:text-gold-bright hover:pl-1 transition-all">${escapeHtml(label)}</a></li>`)
                .join('');
            footerMount.innerHTML = `
                <footer class="bg-gradient-to-b from-[#24140F] to-[#150B08] text-cream/90 border-t-4 border-gold mt-16 pt-14 pb-8">
                    <div class="max-w-7xl mx-auto px-4">
                        <!-- Hái Lộc Mùa Bánh (thay khung email cũ) -->
                        <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#4B0D0D] via-crimson to-[#39100B] border border-gold-bright/35 p-6 md:p-10 mb-14 shadow-2xl heritage-dark-pattern">
                            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
                                <div class="lg:col-span-5">
                                    <span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold-bright mb-2">
                                        <i class="fa-solid fa-sparkles"></i>Lộc Bánh Hương Xưa
                                    </span>
                                    <h3 class="font-serif text-3xl md:text-4xl font-bold text-white leading-tight mb-2">Hôm nay thưởng vị gì? Rút một thẻ lộc ngay!</h3>
                                    <p class="text-white/70 text-sm">Chọn 1 trong 3 thẻ lộc sơn mài để nhận gợi ý món bánh hợp duyên hôm nay kèm <strong class="text-gold-bright">mã ưu đãi bí mật</strong> dùng ngay cho giỏ bánh.</p>
                                </div>
                                <div class="lg:col-span-7">
                                    <div id="fortuneCardsStage" class="grid grid-cols-3 gap-3 sm:gap-4">
                                        ${[
                                            { seal: 'PHÚC', label: 'Thẻ Phúc' },
                                            { seal: 'LỘC', label: 'Thẻ Lộc' },
                                            { seal: 'AN', label: 'Thẻ An' }
                                        ].map((c, idx) => `
                                            <button type="button" data-card="${idx}" class="js-draw-fortune group rounded-2xl border border-gold-bright/65 bg-gradient-to-b from-[#A22020]/90 to-[#5C0E0E]/95 p-4 sm:p-5 flex flex-col items-center justify-center gap-2 shadow-lg ring-4 ring-inset ring-gold-bright/15 transition-all duration-300 hover:-translate-y-2 hover:-rotate-1 hover:border-gold-bright hover:shadow-2xl">
                                                <span class="w-12 h-12 rounded-full border border-gold-bright bg-gold-bright/15 text-gold-bright font-serif font-bold text-sm flex items-center justify-center tracking-wider">${c.seal}</span>
                                                <span class="font-serif text-lg font-bold text-white">${c.label}</span>
                                                <span class="text-[11px] text-gold-bright/85">Bấm rút thẻ</span>
                                            </button>
                                        `).join('')}
                                    </div>
                                    <div id="fortuneResultStage" class="hidden animate-pop rounded-2xl bg-[#180A08]/60 backdrop-blur-md border border-gold-bright/45 p-5"></div>
                                </div>
                            </div>
                        </div>

                        <!-- 4 cột thông tin -->
                        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
                            <div class="lg:col-span-4">
                                <div class="flex items-center gap-3 mb-4">
                                    <span class="w-11 h-11 rounded-xl border-2 border-gold bg-crimson/50 flex items-center justify-center text-center font-serif font-bold text-[10px] leading-tight text-gold-bright">HƯƠNG<br>XƯA</span>
                                    <div>
                                        <div class="font-serif text-2xl font-bold text-white leading-none">${escapeHtml(DATA.site.name)}</div>
                                        <div class="text-[10px] uppercase tracking-[0.16em] text-gold-bright mt-1">Bánh Cổ Truyền Thủ Công Từ 1986</div>
                                    </div>
                                </div>
                                <p class="text-white/60 text-sm leading-relaxed">Gìn giữ công thức gia truyền suốt 40 năm qua từng chiếc bánh chưng bếp củi, bánh nướng mật đường ủ năm, bánh cốm làng Vòng và thức quà ba miền. 100% nguyên liệu tự nhiên.</p>
                                <div class="flex gap-2.5 mt-4">
                                    <a href="#" class="w-10 h-10 rounded-full bg-white/10 border border-gold-bright/20 flex items-center justify-center text-white hover:bg-gold-bright hover:text-ink transition" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
                                    <a href="#" class="w-10 h-10 rounded-full bg-white/10 border border-gold-bright/20 flex items-center justify-center text-white hover:bg-gold-bright hover:text-ink transition" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
                                    <a href="#" class="w-10 h-10 rounded-full bg-white/10 border border-gold-bright/20 flex items-center justify-center text-white hover:bg-gold-bright hover:text-ink transition" aria-label="TikTok"><i class="fa-brands fa-tiktok"></i></a>
                                    <a href="#" class="w-10 h-10 rounded-full bg-white/10 border border-gold-bright/20 flex items-center justify-center text-white hover:bg-gold-bright hover:text-ink transition" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
                                </div>
                            </div>

                            <div class="lg:col-span-2">
                                <h6 class="text-gold-bright text-xs font-bold uppercase tracking-[0.14em] mb-4">Danh Mục Bánh</h6>
                                <ul class="space-y-2 text-sm text-white/70">
                                    ${catLinks}
                                    <li id="footCatPager" class="flex items-center gap-2 pt-1 text-xs"></li>
                                    <li><a href="gift-box.html" class="text-gold-bright font-medium hover:underline"><i class="fa-solid fa-sparkles mr-1"></i>Tự chọn hộp quà</a></li>
                                </ul>
                            </div>

                            <div class="lg:col-span-3">
                                <h6 class="text-gold-bright text-xs font-bold uppercase tracking-[0.14em] mb-4">Hỗ Trợ Khách Hàng</h6>
                                <ul class="space-y-2 text-sm text-white/70">
                                    <li><a href="order-tracking.html" class="hover:text-gold-bright hover:pl-1 transition-all">Tra cứu đơn hàng</a></li>
                                    <li><a href="about.html" class="hover:text-gold-bright hover:pl-1 transition-all">Câu chuyện nghệ nhân & Quy trình</a></li>
                                    <li><a href="blog.html" class="hover:text-gold-bright hover:pl-1 transition-all">Chuyện nghề bánh & Văn hóa trà</a></li>
                                    <li><a href="contact.html" class="hover:text-gold-bright hover:pl-1 transition-all">Đặt tráp cưới & Quà doanh nghiệp</a></li>
                                    <li><a href="cart.html" class="hover:text-gold-bright hover:pl-1 transition-all">Giỏ hàng & Mã ưu đãi</a></li>
                                </ul>
                            </div>

                            <div class="lg:col-span-3">
                                <h6 class="text-gold-bright text-xs font-bold uppercase tracking-[0.14em] mb-4">Liên Hệ Tiệm Bánh</h6>
                                <ul class="space-y-2.5 text-sm text-white/70">
                                    <li><i class="fa-solid fa-location-dot text-gold-bright mr-2"></i>${escapeHtml(DATA.site.address)}</li>
                                    <li><i class="fa-solid fa-phone text-gold-bright mr-2"></i>Hotline: <a href="tel:0904868986" class="text-white hover:text-gold-bright">${escapeHtml(DATA.site.phone)}</a></li>
                                    <li><i class="fa-solid fa-envelope text-gold-bright mr-2"></i>${escapeHtml(DATA.site.email)}</li>
                                    <li><i class="fa-regular fa-clock text-gold-bright mr-2"></i>Mở cửa: 07:30 – 21:00 (T2 – CN)</li>
                                </ul>
                                <div class="mt-4 p-2.5 rounded-xl bg-white/10 text-xs text-white/75">
                                    <i class="fa-solid fa-circle-check text-gold-bright mr-1.5"></i>Chứng nhận VSATTP · Đóng gói chuẩn quà biếu
                                </div>
                            </div>
                        </div>

                        <div class="pt-6 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-white/50">
                            <div>&copy; ${new Date().getFullYear()} <strong class="text-white/80">${escapeHtml(DATA.site.name)}</strong>. Gìn giữ tinh hoa bánh truyền thống Việt Nam.</div>
                            <div>Xây dựng bằng HTML5 · Tailwind CSS · Vanilla JavaScript</div>
                        </div>
                    </div>
                </footer>

                <button type="button" id="backToTop" class="fixed right-5 bottom-6 z-40 w-11 h-11 rounded-full bg-gradient-to-br from-crimson to-crimson-dark text-white border-2 border-gold-bright shadow-xl flex items-center justify-center opacity-0 pointer-events-none translate-y-3 transition-all duration-300 hover:-translate-y-1" aria-label="Lên đầu trang">
                    <i class="fa-solid fa-arrow-up"></i>
                </button>
            `;

            paginate([...footerMount.querySelectorAll('.js-foot-cat')], footerMount.querySelector('#footCatPager'), 8, true);
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        injectLayout();
        syncMiniCart();
        syncWishlistUI();
        initScrollReveal();
        fetch('/api/me').then(r => r.json()).then(({ user }) => {
            if (user) document.getElementById('navAccountLabel').textContent = user.name.split(' ').pop();
        }).catch(() => {});

        const header = document.getElementById('siteHeader');
        const backToTop = document.getElementById('backToTop');
        window.addEventListener('scroll', () => {
            header?.classList.toggle('shadow-md', window.scrollY > 30);
            const showTop = window.scrollY > 380;
            backToTop?.classList.toggle('opacity-0', !showTop);
            backToTop?.classList.toggle('pointer-events-none', !showTop);
            backToTop?.classList.toggle('translate-y-3', !showTop);
        });
        backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

        // Mở/đóng Header Controls
        document.getElementById('btnOpenSearch')?.addEventListener('click', () => openModal('searchModal'));
        document.getElementById('btnOpenWishlist')?.addEventListener('click', () => openDrawer('wishlistDrawer'));
        document.getElementById('btnOpenCart')?.addEventListener('click', () => openDrawer('miniCartDrawer'));
        document.getElementById('btnMobileMenu')?.addEventListener('click', () => {
            document.getElementById('mobileNavPanel')?.classList.toggle('hidden');
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeAllOverlays();
        });

        document.addEventListener('click', (e) => {
            if (e.target.closest('.js-close-overlay') || e.target.classList.contains('js-overlay-backdrop')) {
                closeAllOverlays();
                return;
            }
            const addBtn = e.target.closest('.js-quick-add');
            if (addBtn) { addToCart(addBtn.dataset.id, 0, 1, false); return; }

            const wishBtn = e.target.closest('.js-wishlist-btn');
            if (wishBtn) { toggleWishlist(wishBtn.dataset.id); return; }

            const qvBtn = e.target.closest('.js-quick-view');
            if (qvBtn) { openQuickView(qvBtn.dataset.id); return; }

            const removeBtn = e.target.closest('.js-mini-remove');
            if (removeBtn) {
                removeFromCart(removeBtn.dataset.key);
                if (typeof window.onCartPageChanged === 'function') window.onCartPageChanged();
            }
        });

        // Rút Thẻ Lộc Mùa Bánh
        const fortunePool = [
            { title: 'Quẻ Phúc — Đoàn Viên Ngọt Lành', verse: '“Ánh trăng rằm dịu nhẹ bên hiên — Chén trà sen ấm, bánh mềm trọn duyên.”', productId: 'HVX-0002', voucher: 'HUONGXUA10', voucherText: 'Giảm 10% đơn từ 200.000đ' },
            { title: 'Quẻ Lộc — Tài Lộc Hanh Thông', verse: '“Sắc cốm xanh thơm hương lúa mới — Mở hộp quà xưa, vạn sự an khang.”', productId: 'HVX-0003', voucher: 'QUABIEU50K', voucherText: 'Giảm thẳng 50.000đ đơn từ 350.000đ' },
            { title: 'Quẻ An — Thảnh Thơi Thưởng Trà', verse: '“Đậu xanh tan mịn đầu môi — Một ngụm trà nóng, lòng thôi bộn bề.”', productId: 'HVX-0005', voucher: 'FREESHIP', voucherText: 'Miễn phí giao hàng đơn từ 150.000đ' },
            { title: 'Quẻ Vượng — Đậm Đà Tình Quê', verse: '“Vỏ ngàn lớp quyện sầu riêng chín — Trao nhau vị ngọt, ấm tình phương Nam.”', productId: 'HVX-0004', voucher: 'TRUNGTHU15', voucherText: 'Giảm 15% đơn từ 500.000đ' }
        ];

        const cardsStage = document.getElementById('fortuneCardsStage');
        const resultStage = document.getElementById('fortuneResultStage');
        if (cardsStage && resultStage) {
            cardsStage.addEventListener('click', (e) => {
                const btn = e.target.closest('.js-draw-fortune');
                if (!btn) return;
                const pick = fortunePool[Math.floor(Math.random() * fortunePool.length)];
                const prod = DATA.products.find(p => p.id === pick.productId) || DATA.products[0];

                resultStage.innerHTML = `
                    <div class="flex flex-col sm:flex-row sm:items-center gap-4">
                        <img src="${escapeHtml(prod.image)}" alt="${escapeHtml(prod.name)}" class="w-20 h-20 rounded-xl object-cover border-2 border-gold-bright shrink-0">
                        <div class="flex-1 min-w-0">
                            <div class="flex flex-wrap justify-between items-center gap-2 mb-1">
                                <span class="px-3 py-0.5 rounded-full bg-gold-bright text-ink text-xs font-bold">${escapeHtml(pick.title)}</span>
                                <button type="button" id="btnRedrawFortune" class="text-xs text-gold-bright hover:underline"><i class="fa-solid fa-rotate mr-1"></i>Rút thẻ khác</button>
                            </div>
                            <div class="font-calligraphy text-xl text-white mb-1">${escapeHtml(pick.verse)}</div>
                            <div class="text-xs text-white/70 mb-2.5">
                                Bánh hợp duyên: <a href="product-detail.html?slug=${encodeURIComponent(prod.slug)}" class="text-gold-bright font-semibold hover:underline">${escapeHtml(prod.name)}</a>
                            </div>
                            <div class="flex flex-wrap items-center gap-2">
                                <span class="px-2.5 py-1 rounded-md border border-dashed border-gold-bright bg-gold-bright/20 text-gold-bright text-xs font-bold tracking-wider">${escapeHtml(pick.voucher)}</span>
                                <span class="text-xs text-white/65">${escapeHtml(pick.voucherText)}</span>
                                <button type="button" class="sm:ml-auto px-3.5 py-1.5 rounded-full bg-gold-bright text-ink text-xs font-bold hover:bg-gold-pale transition js-copy-fortune-voucher" data-code="${escapeHtml(pick.voucher)}">
                                    <i class="fa-solid fa-ticket mr-1"></i>Lưu mã ngay
                                </button>
                            </div>
                        </div>
                    </div>
                `;
                cardsStage.classList.add('hidden');
                resultStage.classList.remove('hidden');
            });

            resultStage.addEventListener('click', (e) => {
                if (e.target.closest('#btnRedrawFortune')) {
                    resultStage.classList.add('hidden');
                    cardsStage.classList.remove('hidden');
                    return;
                }
                const copyBtn = e.target.closest('.js-copy-fortune-voucher');
                if (copyBtn) {
                    const code = copyBtn.dataset.code;
                    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).catch(() => {});
                    setVoucherCode(code);
                    showToast(`Đã sao chép & lưu sẵn mã ${code} vào giỏ bánh của bạn!`, true);
                }
            });
        }
    });

    window.HVX = {
        DATA, escapeHtml, formatVnd, formatDateVi, formatDateTimeVi, getQueryParam,
        getAllReviews, addReview, getAllOrders, saveOrder, placeOrder, saveContact,
        getCartItems, getCartSummary, addToCart, addCustomGiftBox,
        updateCartQty, removeFromCart, clearCart, applyVoucher,
        getWishlist, toggleWishlist, openQuickView, openModal, closeModal, openDrawer, closeDrawer,
        renderStars, renderProductCard, showToast, syncMiniCart, initScrollReveal
    };
})();
