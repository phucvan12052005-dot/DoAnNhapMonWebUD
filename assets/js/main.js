// ===== DATA =====
  const products = [
    { id:1, name:'iPhone 16 Pro Max 256GB Titanium', brand:'Apple', cat:'phone', price:34990000, oldPrice:36990000, img:'assets/images/iphone-16-pro-max-titaniun .png', badge:'new', rating:5, reviews:128 },
    { id:2, name:'Samsung Galaxy S25 Ultra 512GB', brand:'Samsung', cat:'phone', price:29990000, oldPrice:33990000, img:'assets/images/samsung-galaxy-s25-ultra.jpg', badge:'sale', rating:5, reviews:94 },
    { id:3, name:'Xiaomi 14T Pro 12GB/256GB', brand:'Xiaomi', cat:'phone', price:14990000, oldPrice:17990000, img:'assets/images/xiaomi-14t.jpg', badge:'sale', rating:4, reviews:67 },
    { id:4, name:'OPPO Find X8 Pro 512GB', brand:'OPPO', cat:'phone', price:23990000, oldPrice:26990000, img:'assets/images/oppo-find-x8-pro_2_1.jpg', badge:'new', rating:4, reviews:45 },
    { id:5, name:'MacBook Air M3 8GB/256GB', brand:'Apple', cat:'laptop', price:27990000, oldPrice:29990000, img:'assets/images/MacM3.jpg', badge:'hot', rating:5, reviews:210 },
    { id:6, name:'Asus ROG Zephyrus G14 RTX 4060', brand:'Asus', cat:'laptop', price:32990000, oldPrice:35990000, img:'assets/images/ASUS-ROG-ZEPHYRUS.jpg', badge:'hot', rating:5, reviews:88 },
    { id:7, name:'iPad Pro M4 11 inch WiFi 256GB', brand:'Apple', cat:'tablet', price:22990000, oldPrice:24990000, img:'assets/images/APPLE-IPAD-PRO-M4.jpg', badge:'new', rating:5, reviews:156 },
    { id:8, name:'Sony WH-1000XM5 Chống ồn', brand:'Sony', cat:'audio', price:7990000, oldPrice:9490000, img:'assets/images/sony-wf.jpg', badge:'sale', rating:5, reviews:302 },
    { id:9, name:'AirPods Pro 2nd Gen USB-C', brand:'Apple', cat:'audio', price:6490000, oldPrice:7490000, img:'assets/images/apple-airpods-pro.jpg', badge:'sale', rating:5, reviews:445 },
    { id:10, name:'Samsung Galaxy Tab S10+ WiFi', brand:'Samsung', cat:'tablet', price:18990000, oldPrice:21990000, img:'assets/images/samsung-galaxy-tab-s10-plus.jpg', badge:'sale', rating:4, reviews:73 },
    { id:16, name:'Apple Watch Series 10 45mm', brand:'Apple', cat:'watch', price:10990000, oldPrice:14990000, img:'assets/images/Applewatchseries10.jpg', badge:'sale', rating:5, reviews:82 },
    { id:17, name:'Samsung Galaxy Buds3 Pro ANC', brand:'Samsung', cat:'audio', price:3490000, oldPrice:4990000, img:'assets/images/galaxybuds3pro.jpg', badge:'sale', rating:5, reviews:64 },
    { id:18, name:'Xiaomi Smart Band 9 Pro', brand:'Xiaomi', cat:'watch', price:990000, oldPrice:1590000, img:'assets/images/XiaomiSmartBand9Pro.jpg', badge:'hot', rating:4, reviews:51 },
    { id:19, name:'Asus ZenFone 11 Ultra 16GB', brand:'Asus', cat:'phone', price:19990000, oldPrice:24990000, img:'assets/images/AsusZenFone11Ultra16GB.jpg', badge:'sale', rating:5, reviews:39 },
    { id:20, name:'Sony LinkBuds S TWS', brand:'Sony', cat:'audio', price:2490000, oldPrice:3990000, img:'assets/images/SonyLinkBudsSTWS.jpg', badge:'sale', rating:4, reviews:47 },
  ];

  const flashProducts = [
    { id:11, name:'Apple Watch Series 10 45mm', price:10990000, oldPrice:14990000, sold:78, img:'assets/images/Applewatchseries10.jpg' },
    { id:12, name:'Galaxy Buds3 Pro ANC', price:3490000, oldPrice:4990000, sold:65, img:'assets/images/galaxybuds3pro.jpg' },
    { id:13, name:'Xiaomi Smart Band 9 Pro', price:990000, oldPrice:1590000, sold:90, img:'assets/images/XiaomiSmartBand9Pro.jpg' },
    { id:14, name:'Asus ZenFone 11 Ultra 16GB', price:19990000, oldPrice:24990000, sold:55, img:'assets/images/AsusZenFone11Ultra16GB.jpg' },
    { id:15, name:'Sony LinkBuds S TWS', price:2490000, oldPrice:3990000, sold:82, img:'assets/images/SonyLinkBudsSTWS.jpg' },
  ];

  // ===== CART STATE =====
  let cart = JSON.parse(localStorage.getItem('tnat_cart') || '[]');
  let currentUser = null;
  // Hiển thị liên kết xác thực ngay khi tải trang, không đợi API phản hồi.
  updateAccountUI();
  const authReady = fetch('api/auth.php?action=me', { credentials: 'same-origin' })
    .then(response => response.json()).then(result => {
      currentUser = result.user || null;
      updateAccountUI();
      return currentUser;
    }).catch(() => {
      updateAccountUI();
      return null;
    });

  function updateAccountUI() {
    document.querySelectorAll('[data-account-widget]').forEach(widget => {
      widget.innerHTML = '<a class="hdr-btn" href="account.html"><i class="fas fa-user"></i><span>Tài khoản</span></a>';
    });
    document.querySelectorAll('[data-auth-links]').forEach(links => {
      links.innerHTML = currentUser
        ? `<span>Xin chào, ${escapeHtml(currentUser.name)}</span> <a href="order-lookup.html"><i class="fas fa-file-alt"></i> Tra cứu đơn hàng</a>`
        : '<a href="login-form.html"><i class="fas fa-user"></i> Đăng nhập</a><a href="register-form.html"><i class="fas fa-user-plus"></i> Đăng ký</a>';
    });
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  }
  async function logoutAccount() {
    await fetch('api/auth.php', { method:'POST', headers:{'Content-Type':'application/json'}, credentials:'same-origin', body:JSON.stringify({action:'logout'}) });
    currentUser = null;
    updateAccountUI();
    window.location.href = 'index.html';
  }
  window.logoutAccount = logoutAccount;

  function saveCart() { localStorage.setItem('tnat_cart', JSON.stringify(cart)); }

  async function addToCart(id) {
    await authReady;
    if (!currentUser) {
      const next = encodeURIComponent(window.location.pathname.split('/').pop() + window.location.search + window.location.hash);
      window.location.href = `login-form.html?next=${next}`;
      return;
    }
    const prod = products.find(p => p.id === id) || flashProducts.find(p => p.id === id);
    if (!prod) return;
    const existing = cart.find(c => c.id === id);
    if (existing) existing.qty++;
    else cart.push({ ...prod, qty: 1 });
    saveCart();
    updateCartUI();
    showToast('✓ Đã thêm vào giỏ hàng!', 'success');
  }

  function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    saveCart(); updateCartUI(); renderCart();
  }

  function changeQty(id, delta) {
    const item = cart.find(c => c.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) removeFromCart(id);
    else { saveCart(); updateCartUI(); renderCart(); }
  }

  function updateCartUI() {
    const total = cart.reduce((a, c) => a + c.qty, 0);
    document.getElementById('cartBadge').textContent = total;
  }

  function renderCart() {
    const body = document.getElementById('cartBody');
    const foot = document.getElementById('cartFoot');
    if (cart.length === 0) {
      body.innerHTML = `<div class="cart-empty"><i class="fas fa-shopping-cart"></i><p>Giỏ hàng trống</p></div>`;
      foot.style.display = 'none'; return;
    }
    foot.style.display = 'block';
    body.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}" />
        <div class="ci-info">
          <div class="ci-name">${item.name}</div>
          <div class="ci-price">${fmt(item.price)}</div>
          <div class="ci-qty">
            <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
          </div>
        </div>
        <i class="fas fa-trash ci-del" onclick="removeFromCart(${item.id})"></i>
      </div>
    `).join('');
    const total = cart.reduce((a, c) => a + c.price * c.qty, 0);
    document.getElementById('cartTotal').textContent = fmt(total);
  }

  function toggleCart() {
    document.getElementById('cartOverlay').classList.toggle('open');
    renderCart();
  }
  function closeCartOutside(e) {
    if (e.target === document.getElementById('cartOverlay')) toggleCart();
  }

  // ===== FORMAT =====
  function fmt(n) { return n.toLocaleString('vi-VN') + '₫'; }
  function discount(p, op) { return Math.round((1 - p/op) * 100); }
  function stars(n) { return '★'.repeat(n) + '☆'.repeat(5-n); }

  // ===== RENDER PRODUCTS =====
  let currentCat = 'all';
  let currentBrand = 'all';

  function getFiltered() {
    return products.filter(p =>
      (currentCat === 'all' || p.cat === currentCat) &&
      (currentBrand === 'all' || p.brand === currentBrand)
    );
  }

  function renderProducts() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;
    const list = getFiltered();
    if (list.length === 0) {
      grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#999;padding:40px">Không tìm thấy sản phẩm</p>';
      return;
    }
    grid.innerHTML = list.map(p => {
      const bClass = p.badge === 'sale' ? 'badge-sale' : p.badge === 'new' ? 'badge-new' : 'badge-hot';
      const bText = p.badge === 'sale' ? `−${discount(p.price,p.oldPrice)}%` : p.badge === 'new' ? 'Mới' : 'Hot';
      return `
        <div class="product-card" onclick="location.href='detail.html?id=${p.id}'">
          <div class="card-badges"><span class="badge ${bClass}">${bText}</span></div>
          <div class="card-img-wrap"><img src="${p.img}" alt="${p.name}" /></div>
          <div class="card-body">
            <div class="card-name">${p.name}</div>
            <div class="card-prices">
              <span class="price-new">${fmt(p.price)}</span>
              <span class="price-old">${fmt(p.oldPrice)}</span>
              <span class="price-discount">−${discount(p.price,p.oldPrice)}%</span>
            </div>
            <div class="card-stars">${stars(p.rating)} <span>(${p.reviews})</span></div>
            <button class="card-add-btn" onclick="event.stopPropagation(); addToCart(${p.id})"><i class="fas fa-cart-plus"></i> Thêm vào giỏ</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function filterProducts(cat, el) {
    currentCat = cat;
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
    renderProducts();
  }

  function filterBrand(brand) {
    currentBrand = brand;
    document.querySelectorAll('.brand-chip').forEach(c => c.classList.remove('active'));
    event.currentTarget.classList.add('active');
    renderProducts();
  }

  // ===== FLASH SALE =====
  function renderFlash() {
    const grid = document.getElementById('flashGrid');
    if (!grid) return;
    grid.innerHTML = flashProducts.map(p => `
      <div class="flash-card" onclick="location.href='detail.html?id=${p.id}'">
        <img src="${p.img}" alt="${p.name}" />
        <div class="f-name">${p.name}</div>
        <div class="f-price">${fmt(p.price)}</div>
        <div class="f-old">${fmt(p.oldPrice)}</div>
        <div class="flash-progress"><div class="flash-bar" style="width:${p.sold}%"></div></div>
        <div style="font-size:11px;color:#666;margin-top:3px">Đã bán ${p.sold}%</div>
      </div>
    `).join('');
  }

  // ===== COUNTDOWN =====
  function startCountdown() {
    if (!document.getElementById('cH') || !document.getElementById('cM') || !document.getElementById('cS')) return;
    let end = new Date();
    end.setHours(23, 59, 59, 0);
    function tick() {
      const now = new Date();
      let diff = Math.max(0, end - now);
      const h = String(Math.floor(diff/3600000)).padStart(2,'0');
      const m = String(Math.floor((diff%3600000)/60000)).padStart(2,'0');
      const s = String(Math.floor((diff%60000)/1000)).padStart(2,'0');
      document.getElementById('cH').textContent = h;
      document.getElementById('cM').textContent = m;
      document.getElementById('cS').textContent = s;
    }
    tick(); setInterval(tick, 1000);
  }

  // ===== SLIDER =====
  let currentSlide = 0;
  const slides = document.querySelectorAll('.slide');
  const dotsEl = document.getElementById('slideDots');
  slides.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'dot' + (i===0?' active':'');
    d.onclick = () => goSlide(i);
    dotsEl?.appendChild(d);
  });
  function goSlide(n) {
    if (!slides.length) return;
    slides[currentSlide].classList.remove('active');
    document.querySelectorAll('.dot')[currentSlide].classList.remove('active');
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    document.querySelectorAll('.dot')[currentSlide].classList.add('active');
  }
  if (slides.length) setInterval(() => goSlide(currentSlide + 1), 4000);

  // ===== SEARCH =====
  function normalizeSearch(value) {
    return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\u0111/gi, 'd').toLowerCase();
  }

  const searchInput = document.getElementById('searchInput');
  const suggestionsBox = document.getElementById('searchSuggestions');
  let activeSuggestion = -1;
  function closeSuggestions() {
    if (!suggestionsBox || !searchInput) return;
    suggestionsBox.hidden = true;
    suggestionsBox.innerHTML = '';
    searchInput.setAttribute('aria-expanded', 'false');
    searchInput.removeAttribute('aria-activedescendant');
    activeSuggestion = -1;
  }
  function selectSuggestion(name) {
    if (!searchInput) return;
    searchInput.value = name;
    closeSuggestions();
    handleSearch();
  }
  function renderSuggestions(query) {
    if (!suggestionsBox || !searchInput) return;
    const terms = normalizeSearch(query).split(/\s+/).filter(Boolean);
    if (!terms.length) { closeSuggestions(); return; }
    const catalog = [...products, ...flashProducts];
    const matches = catalog.map(product => {
      const category = product.cat || (/buds|airpods|linkbuds|tws/i.test(product.name) ? 'audio' : '');
      const aliases = { phone:'dien thoai', laptop:'may tinh xach tay', tablet:'may tinh bang', audio:'tai nghe' };
      const searchable = normalizeSearch([product.name, product.brand || '', category, aliases[category] || ''].join(' '));
      return { product, searchable };
    }).filter(item => terms.every(term => item.searchable.includes(term)))
      .sort((a,b) => Number(b.searchable.startsWith(normalizeSearch(query))) - Number(a.searchable.startsWith(normalizeSearch(query))))
      .slice(0, 6);
    if (!matches.length) { closeSuggestions(); return; }
    suggestionsBox.innerHTML = matches.map(({product}, index) => `
      <button type="button" class="search-suggestion" id="searchSuggestion${index}" role="option" aria-selected="false" data-suggestion="${escapeHtml(product.name)}">
        <img src="${escapeHtml(product.img)}" alt="" />
        <span class="search-suggestion-copy"><span class="search-suggestion-name">${escapeHtml(product.name)}</span><span class="search-suggestion-meta">${fmt(product.price)}</span></span>
      </button>`).join('');
    suggestionsBox.hidden = false;
    searchInput.setAttribute('aria-expanded', 'true');
    activeSuggestion = -1;
  }
  function setActiveSuggestion(index) {
    const options = [...(suggestionsBox?.querySelectorAll('.search-suggestion') || [])];
    if (!options.length) return;
    activeSuggestion = (index + options.length) % options.length;
    options.forEach((option, i) => {
      option.classList.toggle('active', i === activeSuggestion);
      option.setAttribute('aria-selected', String(i === activeSuggestion));
    });
    searchInput?.setAttribute('aria-activedescendant', options[activeSuggestion].id);
    options[activeSuggestion].scrollIntoView({ block:'nearest' });
  }
  searchInput?.addEventListener('input', () => renderSuggestions(searchInput.value.trim()));
  suggestionsBox?.addEventListener('click', event => {
    const option = event.target.closest('[data-suggestion]');
    if (option) selectSuggestion(option.dataset.suggestion);
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.search-bar')) closeSuggestions();
  });

  function renderSearchResults(query) {
    const grid = document.getElementById('productGrid');
    if (!grid) return false;
    const terms = normalizeSearch(query).split(/\s+/).filter(Boolean);
    const catalog = [...products, ...flashProducts];
    const categoryAliases = { phone: 'dien thoai phone', laptop: 'laptop may tinh xach tay', tablet: 'may tinh bang tablet', audio: 'tai nghe audio' };
    const results = catalog.filter(product => {
      const inferredCategory = product.cat || (/buds|airpods|linkbuds|tws/i.test(product.name) ? 'audio' : '');
      const searchable = normalizeSearch([product.name, product.brand || '', inferredCategory, categoryAliases[inferredCategory] || ''].join(' '));
      return terms.every(term => searchable.includes(term));
    });
    const status = document.getElementById('searchStatus');
    if (status) status.innerHTML = `K&#7871;t qu&#7843; cho <strong>${escapeHtml(query)}</strong> (${results.length})`;

    if (!results.length) {
      grid.innerHTML = '<p class="search-empty">Kh&#244;ng t&#236;m th&#7845;y s&#7843;n ph&#7849;m ph&#249; h&#7907;p.</p>';
      return true;
    }

    grid.innerHTML = results.map(product => {
      const sale = product.badge === 'sale' || !product.badge;
      const badgeClass = sale ? 'badge-sale' : product.badge === 'new' ? 'badge-new' : 'badge-hot';
      const badgeText = sale ? `&#8722;${discount(product.price, product.oldPrice)}%` : product.badge === 'new' ? 'M&#7899;i' : 'Hot';
      const rating = product.rating ? `<div class="card-stars">${stars(product.rating)} <span>(${product.reviews})</span></div>` : '';
      return `
        <div class="product-card" onclick="location.href='detail.html?id=${product.id}'">
          <div class="card-badges"><span class="badge ${badgeClass}">${badgeText}</span></div>
          <div class="card-img-wrap"><img src="${product.img}" alt="${escapeHtml(product.name)}" /></div>
          <div class="card-body">
            <div class="card-name">${escapeHtml(product.name)}</div>
            <div class="card-prices">
              <span class="price-new">${fmt(product.price)}</span>
              <span class="price-old">${fmt(product.oldPrice)}</span>
              <span class="price-discount">&#8722;${discount(product.price, product.oldPrice)}%</span>
            </div>
            ${rating}
            <button class="card-add-btn" onclick="event.stopPropagation(); addToCart(${product.id})"><i class="fas fa-cart-plus"></i> Th&#234;m v&#224;o gi&#7887;</button>
          </div>
        </div>`;
    }).join('');
    return true;
  }

  function handleSearch() {
    const input = document.getElementById('searchInput');
    const query = input ? input.value.trim() : '';
    const isHomePage = Boolean(document.getElementById('productGrid'));
    if (!isHomePage) {
      window.location.href = query ? `index.html?search=${encodeURIComponent(query)}` : 'index.html';
      return;
    }
    if (!query) {
      history.replaceState(null, '', window.location.pathname);
      const status = document.getElementById('searchStatus');
      if (status) status.textContent = '';
      currentCat = 'all';
      currentBrand = 'all';
      renderProducts();
      return;
    }
    history.replaceState(null, '', `?search=${encodeURIComponent(query)}`);
    renderSearchResults(query);
  }

  searchInput?.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown' && !suggestionsBox?.hidden) { event.preventDefault(); setActiveSuggestion(activeSuggestion + 1); }
    else if (event.key === 'ArrowUp' && !suggestionsBox?.hidden) { event.preventDefault(); setActiveSuggestion(activeSuggestion < 0 ? 0 : activeSuggestion - 1); }
    else if (event.key === 'Escape') closeSuggestions();
    else if (event.key === 'Enter') {
      event.preventDefault();
      const active = suggestionsBox?.querySelector('.search-suggestion.active');
      if (active) selectSuggestion(active.dataset.suggestion);
      else { closeSuggestions(); handleSearch(); }
    }
  });
  // ===== TOAST =====
  function showToast(msg, type='') {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.className = 'toast show ' + type;
    setTimeout(() => t.className = 'toast', 2500);
  }

  // ===== SCROLL TOP =====
  window.addEventListener('scroll', () => {
    document.getElementById('scrollTop').classList.toggle('show', window.scrollY > 400);
  });





  // ===== INIT =====
  renderProducts();
  renderFlash();
  startCountdown();
  updateCartUI();
  const initialSearch = new URLSearchParams(window.location.search).get('search');
  if (initialSearch) {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.value = initialSearch;
    renderSearchResults(initialSearch);
  }
