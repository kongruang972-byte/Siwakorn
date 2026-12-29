const getUser = () => JSON.parse(localStorage.getItem("rs_user") || "null");
const saveUser = (user) => localStorage.setItem("rs_user", JSON.stringify(user));
const getHistory = () => JSON.parse(localStorage.getItem("rs_history") || "[]");
const saveHistory = (list) => localStorage.setItem("rs_history", JSON.stringify(list));

let selectedProduct = null;


document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initHomePage();
  initShopPage();
  initTopupPage();
  initHistoryPage();
  initAuthPage();
  initModal();
});

// 1. ระบบ Navbar & สถานะล็อกอินทุกหน้า
function initNavbar() {
  const toggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (toggle && navLinks) {
    toggle.addEventListener("click", () => navLinks.classList.toggle("open"));
  }

  const navAuth = document.getElementById("nav-auth");
  if (!navAuth) return;

  const user = getUser();
  if (user) {
    navAuth.innerHTML = `
      <a href="topup.html" class="btn btn-outline btn-sm">👤 ${user.username} • ฿${user.balance.toFixed(2)}</a>
      <button class="btn btn-primary btn-sm" id="logout-btn">ออก</button>
    `;
    document.getElementById("logout-btn").addEventListener("click", () => {
      localStorage.removeItem("rs_user");
      window.location.href = "index.html";
    });
  } else {
    navAuth.innerHTML = `<a href="auth.html" class="btn btn-primary btn-sm">เข้าสู่ระบบ</a>`;
  }
}

// 2. ระบบหน้าแรก (index.html)
function initHomePage() {
  const announceEl = document.getElementById("announcement-text");
  if (announceEl) announceEl.textContent = SHOP_CONFIG.announcement;

  // สไลด์แบนเนอร์
  const track = document.getElementById("slider-track");
  if (track) {
    track.innerHTML = BANNERS.map(b => `
      <div class="slide">
        <img src="${b.image}" alt="${b.title}">
        <div class="slide-content">
          <span class="tag-red">${b.badge}</span>
          <h1>${b.title}</h1>
          <p>${b.subtitle}</p>
          <a href="${b.link}" class="btn btn-primary">${b.btnText} →</a>
        </div>
      </div>
    `).join("");

    let idx = 0;
    const updateSlide = () => track.style.transform = `translateX(-${idx * 100}%)`;
    document.getElementById("next-slide").onclick = () => { idx = (idx + 1) % BANNERS.length; updateSlide(); };
    document.getElementById("prev-slide").onclick = () => { idx = (idx - 1 + BANNERS.length) % BANNERS.length; updateSlide(); };
    setInterval(() => { idx = (idx + 1) % BANNERS.length; updateSlide(); }, 5000);
  }

  // สถิติร้าน
  const statsGrid = document.getElementById("stats-grid");
  if (statsGrid) {
    statsGrid.innerHTML = SHOP_CONFIG.stats.map(s => `
      <div class="stat-card">
        <div class="stat-icon">${s.icon}</div>
        <div><h3>${s.value}</h3><p>${s.label}</p></div>
      </div>
    `).join("");
  }

  // หมวดหมู่แนะนำ (กดแล้วลิงก์ไป shop.html พร้อมกรองหมวดหมู่ทันที)
  const catGrid = document.getElementById("category-grid");
  if (catGrid) {
    catGrid.innerHTML = CATEGORIES.map(c => `
      <a href="shop.html?cat=${c.id}" class="card">
        <div class="card-img-wrap"><img src="${c.image}" alt="${c.name}"></div>
        <div class="card-body">
          <div class="card-title">${c.name}</div>
          <div class="card-desc">${c.desc}</div>
        </div>
      </a>
    `).join("");
  }

  // สินค้าแนะนำ
  const featGrid = document.getElementById("featured-grid");
  if (featGrid) {
    const featured = PRODUCTS.filter(p => p.featured);
    renderProductCards(featGrid, featured);
  }
}

// 3. ระบบหน้าร้านค้า (shop.html)
function initShopPage() {
  const shopGrid = document.getElementById("shop-grid");
  if (!shopGrid) return;

  const tabsEl = document.getElementById("category-tabs");
  const searchInput = document.getElementById("search-input");

  // อ่านค่า ?cat=... จาก URL
  const params = new URLSearchParams(window.location.search);
  let activeCat = params.get("cat") || "all";

  const renderTabs = () => {
    const allTabs = [{ id: "all", name: "ทั้งหมด" }, ...CATEGORIES];
    tabsEl.innerHTML = allTabs.map(c => `
      <button class="tab-btn ${activeCat === c.id ? "active" : ""}" data-cat="${c.id}">${c.name}</button>
    `).join("");

    tabsEl.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.cat;
        renderTabs();
        renderList();
      });
    });
  };

  const renderList = () => {
    const keyword = searchInput.value.trim().toLowerCase();
    const filtered = PRODUCTS.filter(p => {
      const matchCat = activeCat === "all" || p.category === activeCat;
      const matchText = p.name.toLowerCase().includes(keyword);
      return matchCat && matchText;
    });

    if (filtered.length === 0) {
      shopGrid.innerHTML = `<p style="color:var(--muted); grid-column:1/-1;">ไม่พบสินค้าที่ค้นหา</p>`;
      return;
    }
    renderProductCards(shopGrid, filtered);
  };

  searchInput.addEventListener("input", renderList);
  renderTabs();
  renderList();
}

// ฟังก์ชันสร้างการ์ดสินค้า (ใช้ร่วมกันทั้ง index.html และ shop.html)
function renderProductCards(container, list) {
  container.innerHTML = list.map(p => `
    <div class="card">
      <div class="card-img-wrap">
        <span class="card-badge">${p.badge}</span>
        <img src="${p.image}" alt="${p.name}">
      </div>
      <div class="card-body">
        <div class="card-title">${p.name}</div>
        <div class="card-meta">
          <span class="price">฿${p.price}</span>
          <span class="stock ${p.stock === 0 ? "out" : ""}">
            ${p.stock > 0 ? `คงเหลือ ${p.stock} ชิ้น` : "สินค้าหมด"}
          </span>
        </div>
        <button class="btn btn-primary btn-sm" style="width:100%; margin-top:8px;"
          onclick="openProductModal(${p.id})" ${p.stock === 0 ? "disabled" : ""}>
          ${p.stock > 0 ? "สั่งซื้อสินค้า" : "หมดชั่วคราว"}
        </button>
      </div>
    </div>
  `).join("");
}

// 4. ระบบ Modal ดูรายละเอียด & กดสั่งซื้อสินค้า
function initModal() {
  const modal = document.getElementById("product-modal");
  if (!modal) return;

  const closeModal = () => modal.classList.remove("active");
  document.getElementById("modal-close").onclick = closeModal;
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

  document.getElementById("modal-buy-btn").onclick = () => {
    if (!selectedProduct) return;
    const user = getUser();
    if (!user) {
      alert("กรุณาเข้าสู่ระบบก่อนสั่งซื้อสินค้าครับ");
      window.location.href = "auth.html";
      return;
    }
    if (user.balance < selectedProduct.price) {
      if (confirm("ยอดเงินไม่เพียงพอ ต้องการไปหน้าเติมเงินหรือไม่?")) {
        window.location.href = "topup.html";
      }
      return;
    }

    // หักเงินและบันทึกประวัติการสั่งซื้อ
    user.balance -= selectedProduct.price;
    saveUser(user);

    const history = getHistory();
    history.unshift({
      orderId: "ORD-" + Date.now().toString().slice(-6),
      name: selectedProduct.name,
      price: selectedProduct.price,
      account: selectedProduct.demoAccount,
      date: new Date().toLocaleString("th-TH")
    });
    saveHistory(history);

    alert(`สั่งซื้อสำเร็จ!\nได้รับข้อมูล: ${selectedProduct.demoAccount}`);
    window.location.href = "history.html";
  };
}

function openProductModal(id) {
  selectedProduct = PRODUCTS.find(p => p.id === id);
  if (!selectedProduct) return;

  document.getElementById("modal-img").src = selectedProduct.image;
  document.getElementById("modal-title").textContent = selectedProduct.name;
  document.getElementById("modal-price").textContent = `฿${selectedProduct.price}`;
  document.getElementById("modal-stock").textContent = `พร้อมจำหน่าย ${selectedProduct.stock} ชิ้น`;
  document.getElementById("modal-desc").textContent = selectedProduct.desc;
  document.getElementById("product-modal").classList.add("active");
}

// 5. ระบบหน้าเติมเงิน (topup.html)
function initTopupPage() {
  const balDisplay = document.getElementById("user-balance-display");
  if (!balDisplay) return;

  const user = getUser();
  balDisplay.textContent = user ? `฿${user.balance.toFixed(2)}` : "กรุณาเข้าสู่ระบบก่อน";

  const tabs = document.querySelectorAll(".topup-tab");
  const angpaoForm = document.getElementById("angpao-form");
  const qrForm = document.getElementById("qr-form");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const isAngpao = tab.dataset.tab === "angpao";
      angpaoForm.style.display = isAngpao ? "block" : "none";
      qrForm.style.display = isAngpao ? "none" : "block";
    });
  });

  const addCredit = (amount) => {
    const current = getUser();
    if (!current) {
      alert("กรุณาเข้าสู่ระบบก่อนเติมเงินครับ");
      window.location.href = "auth.html";
      return;
    }
    current.balance += amount;
    saveUser(current);
    alert(`เติมเงินสำเร็จ +฿${amount.toFixed(2)}`);
    location.reload();
  };

  angpaoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    addCredit(100);
  });

  qrForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const amt = Number(document.getElementById("qr-amount").value) || 0;
    if (amt < 10) return alert("เติมขั้นต่ำ 10 บาท");
    addCredit(amt);
  });
}

// 6. ระบบหน้าประวัติการสั่งซื้อ (history.html)
function initHistoryPage() {
  const listEl = document.getElementById("history-list");
  if (!listEl) return;

  const history = getHistory();
  if (history.length === 0) {
    listEl.innerHTML = `<div class="panel" style="text-align:center; color:var(--muted);">ยังไม่มีประวัติการสั่งซื้อ</div>`;
    return;
  }

  listEl.innerHTML = history.map(item => `
    <div class="history-card">
      <div>
        <div style="font-weight:600;">${item.name}</div>
        <div style="font-size:0.85rem; color:var(--muted);">รหัสออเดอร์: ${item.orderId} • ${item.date} • ราคา ฿${item.price}</div>
      </div>
      <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
        <div class="code-box">${item.account}</div>
        <button class="btn btn-outline btn-sm" onclick="copyText('${item.account}')">คัดลอก</button>
      </div>
    </div>
  `).join("");
}

function copyText(text) {
  navigator.clipboard.writeText(text);
  alert("คัดลอกข้อมูลเรียบร้อยแล้ว!");
}

// 7. ระบบหน้าเข้าสู่ระบบ / สมัครสมาชิก (auth.html)
function initAuthPage() {
  const form = document.getElementById("auth-form");
  if (!form) return;

  let mode = "login";
  const tabs = document.querySelectorAll(".auth-tab");
  const title = document.getElementById("auth-title");
  const confirmGroup = document.getElementById("confirm-group");
  const submitBtn = document.getElementById("auth-submit");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      mode = tab.dataset.mode;
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      title.textContent = mode === "login" ? "เข้าสู่ระบบ" : "สมัครสมาชิกใหม่";
      submitBtn.textContent = mode === "login" ? "เข้าสู่ระบบ" : "สมัครสมาชิก";
      confirmGroup.style.display = mode === "register" ? "flex" : "none";
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("auth-username").value.trim();
    const password = document.getElementById("auth-password").value;
    const confirmPass = document.getElementById("auth-confirm").value;

    if (mode === "register" && password !== confirmPass) {
      return alert("รหัสผ่านไม่ตรงกันครับ");
    }

    saveUser({ username, balance: 500 });
    alert(`${mode === "login" ? "เข้าสู่ระบบ" : "สมัครสมาชิก"}สำเร็จ! ยินดีต้อนรับ ${username}`);
    window.location.href = "index.html";
  });
}