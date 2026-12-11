/* ==========================================================================
   THE AMOR – COFFEE & MORE (Coffee Roastery)
   Menu Data & Interactive Ordering Application
   ========================================================================== */

const FALLBACK_DRINK_IMAGE =
  "https://images.pexels.com/photos/36985977/pexels-photo-36985977/free-photo-of-refreshing-iced-matcha-latte-and-creamy-cappuccino.jpeg?auto=compress&cs=tinysrgb&w=800";

const SVG_PLACEHOLDER =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">' +
      '<rect width="800" height="600" fill="#ECF4EA"/>' +
      '<text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#639A58" font-family="sans-serif" font-size="38" font-weight="700">a* THE AMOR</text>' +
      '<text x="50%" y="57%" dominant-baseline="middle" text-anchor="middle" fill="#4A3525" font-family="sans-serif" font-size="20">COFFEE &amp; MORE</text>' +
    "</svg>"
  );

function handleImgError(img) {
  const step = Number(img.dataset.fallbackStep || "0");
  if (step === 0) {
    img.dataset.fallbackStep = "1";
    img.src = FALLBACK_DRINK_IMAGE;
  } else if (step === 1) {
    img.dataset.fallbackStep = "2";
    img.onerror = null;
    img.src = SVG_PLACEHOLDER;
  }
}

const CATEGORIES = [
  { id: "all", label: "Tất cả" },
  { id: "ca-phe", label: "Cà phê" },
  { id: "tra", label: "Trà" },
  { id: "matcha-cacao", label: "Matcha/Cacao" },
  { id: "sua-chua", label: "Sữa chua" },
  { id: "giai-nhiet", label: "Giải nhiệt" },
  { id: "nuoc-ngot", label: "Nước ngọt" },
];

const menuItems = [
  // 1. CÀ PHÊ
  {
    id: "ca-phe-den",
    name: "Cà phê Đen",
    category: "ca-phe",
    categoryLabel: "Cà phê",
    price: 25000,
    badge: "",
    description:
      "Chiết xuất từ hạt Robusta & Arabica rang mộc thủ công, vị đậm sâu, hương gỗ ấm và hậu ngọt thanh kéo dài.",
    image:
      "https://images.pexels.com/photos/3936163/pexels-photo-3936163.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "ca-phe-sua",
    name: "Cà phê Sữa",
    category: "ca-phe",
    categoryLabel: "Cà phê",
    price: 29000,
    badge: "Best Seller",
    description:
      "Cà phê phin truyền thống hòa quyện cùng sữa đặc sánh mịn, cân bằng hoàn hảo giữa vị đắng dịu và độ béo ngậy.",
    image:
      "https://images.pexels.com/photos/33835508/pexels-photo-33835508/free-photo-of-ca-phe-da-vi-t-nam-s-ng-khoai-trong-khung-c-nh-nhi-t-d-i.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "bac-xiu",
    name: "Bạc Xỉu",
    category: "ca-phe",
    categoryLabel: "Cà phê",
    price: 32000,
    badge: "",
    description:
      "Sữa tươi thanh mát kết hợp sữa đặc và một chút cà phê rang xay thơm lừng, dịu nhẹ cho buổi sáng thư thái.",
    image:
      "https://images.pexels.com/photos/36433563/pexels-photo-36433563/free-photo-of-vietnamese-iced-coffee-and-flag-glass-on-rustic-table.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "ca-phe-muoi",
    name: "Cà phê Muối",
    category: "ca-phe",
    categoryLabel: "Cà phê",
    price: 35000,
    badge: "Best Seller",
    description:
      "Món tủ tại THE AMOR với lớp kem muối biển đánh bông mịn màng quyện trên nền cà phê phin đậm đà đầy lôi cuốn.",
    image:
      "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "americano",
    name: "Americano",
    category: "ca-phe",
    categoryLabel: "Cà phê",
    price: 35000,
    badge: "",
    description:
      "Espresso ủ từ hạt rang vừa pha cùng nước tinh khiết mát lạnh, giữ trọn nốt hương trái cây chín và vị chua thanh.",
    image:
      "https://images.pexels.com/photos/32550065/pexels-photo-32550065/free-photo-of-refreshing-iced-coffee-in-a-glass-on-wooden-table.jpeg?auto=compress&cs=tinysrgb&w=800",
  },

  // 2. TRÀ
  {
    id: "tra-dao",
    name: "Trà Đào",
    category: "tra",
    categoryLabel: "Trà",
    price: 39000,
    badge: "",
    description:
      "Trà đen ủ lạnh thanh tao kết hợp miếng đào ngâm giòn ngọt mọng nước, giải nhiệt sảng khoái suốt cả ngày.",
    image:
      "https://images.pexels.com/photos/31066139/pexels-photo-31066139/free-photo-of-refreshing-iced-beverage-with-peach-slices.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "tra-oi-hong",
    name: "Trà Ổi Hồng",
    category: "tra",
    categoryLabel: "Trà",
    price: 39000,
    badge: "Best Seller",
    description:
      "Sắc hồng tự nhiên từ ổi hồng tươi xay ép hòa cùng trà lài thơm dịu, vị chua ngọt cân đối và hương ổi chín nồng nàn.",
    image:
      "https://images.pexels.com/photos/5389613/pexels-photo-5389613.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "tra-atiso-vai",
    name: "Trà Atiso Vải",
    category: "tra",
    categoryLabel: "Trà",
    price: 39000,
    badge: "",
    description:
      "Đài hoa atiso đỏ thanh mát quyện cùng quả vải thiều ngọt thanh, mang đến hậu vị dịu nhẹ và màu đỏ ruby bắt mắt.",
    image:
      "https://images.pexels.com/photos/38293143/pexels-photo-38293143.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "tra-tao-xanh",
    name: "Trà Táo Xanh",
    category: "tra",
    categoryLabel: "Trà",
    price: 39000,
    badge: "",
    description:
      "Trà xanh ủ lạnh kết hợp táo xanh giòn mát và lá bạc hà, đánh thức vị giác bởi sự tươi mới căng tràn.",
    image:
      "https://images.pexels.com/photos/17612823/pexels-photo-17612823/free-photo-of-a-green-drink-with-mint-leaves-and-a-straw.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "tra-nhai-cam-sa",
    name: "Trà Nhài Cam Sả",
    category: "tra",
    categoryLabel: "Trà",
    price: 39000,
    badge: "Signature",
    description:
      "Hương hoa nhài thanh khiết quyện cùng cam vàng mọng nước và sả tươi đập dập ấm áp, thư giãn tinh thần tức thì.",
    image:
      "https://images.pexels.com/photos/4328594/pexels-photo-4328594.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "tra-chanh-mat-ong",
    name: "Trà Chanh Mật Ong",
    category: "tra",
    categoryLabel: "Trà",
    price: 39000,
    badge: "",
    description:
      "Trà đen dịu vị hòa cùng mật ong rừng ngọt ấm và nước cốt chanh tươi, nhẹ nhàng thanh lọc cơ thể.",
    image:
      "https://images.pexels.com/photos/37105558/pexels-photo-37105558/free-photo-of-fresh-iced-tea-with-lime-and-honey-in-jakarta.jpeg?auto=compress&cs=tinysrgb&w=800",
  },

  // 3. MATCHA / CACAO
  {
    id: "latte-matcha",
    name: "Latte Matcha",
    category: "matcha-cacao",
    categoryLabel: "Matcha/Cacao",
    price: 39000,
    badge: "Signature",
    description:
      "Bột trà xanh matcha tuyển chọn đánh tay mịn bọt cùng sữa tươi thanh béo, vị chát nhẹ tinh tế và hậu ngọt dịu.",
    image:
      "https://images.pexels.com/photos/31599066/pexels-photo-31599066/free-photo-of-refreshing-iced-matcha-latte-with-sunglasses.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "cacao-sua",
    name: "Cacao Sữa",
    category: "matcha-cacao",
    categoryLabel: "Matcha/Cacao",
    price: 39000,
    badge: "",
    description:
      "Cacao nguyên chất đậm vị sô-cô-la đắng nhẹ quyện sữa đặc và sữa tươi, thơm nồng ấm áp đầy năng lượng.",
    image:
      "https://images.unsplash.com/photo-1634112957296-3f60457b21e6?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "cacao-bac-ha",
    name: "Cacao Bạc Hà",
    category: "matcha-cacao",
    categoryLabel: "Matcha/Cacao",
    price: 39000,
    badge: "",
    description:
      "Sự kết hợp đầy thú vị giữa cacao sánh đậm và siro bạc hà the mát, tạo cảm giác sảng khoái khó quên.",
    image:
      "https://images.pexels.com/photos/32469289/pexels-photo-32469289/free-photo-of-delicious-chocolate-milkshake-in-cozy-cafe.jpeg?auto=compress&cs=tinysrgb&w=800",
  },

  // 4. SỮA CHUA
  {
    id: "sua-chua-da",
    name: "Sữa chua Đá",
    category: "sua-chua",
    categoryLabel: "Sữa chua",
    price: 39000,
    badge: "",
    description:
      "Sữa chua lên men tự nhiên đánh nhuyễn cùng đá bào mịn và sữa đặc, chua dịu mát lạnh cực kỳ dễ uống.",
    image:
      "https://images.pexels.com/photos/7474043/pexels-photo-7474043.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "sua-chua-dao",
    name: "Sữa chua Đào",
    category: "sua-chua",
    categoryLabel: "Sữa chua",
    price: 39000,
    badge: "",
    description:
      "Sữa chua sánh mịn quyện mứt đào vàng thơm lừng cùng topping đào miếng giòn ngọt tự nhiên.",
    image:
      "https://images.pexels.com/photos/14509267/pexels-photo-14509267.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "sua-chua-viet-quat",
    name: "Sữa chua Việt Quất",
    category: "sua-chua",
    categoryLabel: "Sữa chua",
    price: 39000,
    badge: "Best Seller",
    description:
      "Mứt việt quất chua ngọt hài hòa hòa quyện cùng sữa chua béo mịn, giàu chất chống oxy hóa và tươi mát.",
    image:
      "https://images.pexels.com/photos/8805131/pexels-photo-8805131.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "sua-chua-chanh-leo",
    name: "Sữa chua Chanh Leo",
    category: "sua-chua",
    categoryLabel: "Sữa chua",
    price: 39000,
    badge: "",
    description:
      "Cốt chanh leo tươi vàng óng thơm nức kết hợp sữa chua đá mịn màng, vị chua thanh đánh thức vị giác.",
    image:
      "https://images.unsplash.com/photo-1786783506825-1bdc1d2acd72?auto=format&fit=crop&w=800&q=80",
  },

  // 5. GIẢI NHIỆT
  {
    id: "da-chanh",
    name: "Đá Chanh",
    category: "giai-nhiet",
    categoryLabel: "Giải nhiệt",
    price: 29000,
    badge: "",
    description:
      "Chanh tươi vắt mới mỗi ly pha cùng đường mía thanh ngọt và đá viên mát lạnh, giải khát tức thì giữa ngày nắng.",
    image:
      "https://images.pexels.com/photos/27551844/pexels-photo-27551844/free-photo-of-a-glass-of-lemonade-with-mint-and-a-straw.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "da-me",
    name: "Đá Me",
    category: "giai-nhiet",
    categoryLabel: "Giải nhiệt",
    price: 35000,
    badge: "",
    description:
      "Me rim dẻo chua ngọt đậm đà kiểu truyền thống, thêm đậu phộng rang giòn bùi thơm lừng đặc trưng.",
    image:
      "https://images.pexels.com/photos/34467107/pexels-photo-34467107/free-photo-of-refreshing-tamarind-juice-with-lime-on-wooden-tray.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "cam-ep",
    name: "Cam Ép",
    category: "giai-nhiet",
    categoryLabel: "Giải nhiệt",
    price: 35000,
    badge: "",
    description:
      "100% cam sành tươi ép nguyên chất mỗi ngày, giữ trọn vị ngọt tự nhiên và nguồn vitamin C dồi dào.",
    image:
      "https://images.pexels.com/photos/30900665/pexels-photo-30900665/free-photo-of-refreshing-glass-of-orange-juice-with-slice.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "chanh-day",
    name: "Chanh Dây",
    category: "giai-nhiet",
    categoryLabel: "Giải nhiệt",
    price: 35000,
    badge: "",
    description:
      "Chanh dây tươi ướp đường phèn dịu ngọt, hương thơm nhiệt đới nồng nàn và hạt giòn vui miệng.",
    image:
      "https://images.pexels.com/photos/17612801/pexels-photo-17612801/free-photo-of-a-drink-with-a-fruit-and-a-slice-of-orange.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "tac-xi-muoi",
    name: "Tắc Xí Muội",
    category: "giai-nhiet",
    categoryLabel: "Giải nhiệt",
    price: 35000,
    badge: "Signature",
    description:
      "Nước tắc tươi thơm vỏ quyện xí muội mặn ngọt hài hòa, vừa giải nhiệt sâu vừa làm dịu cổ họng.",
    image:
      "https://images.pexels.com/photos/40441609/pexels-photo-40441609/free-photo-of-refreshing-iced-drinks-on-granite-counter.jpeg?auto=compress&cs=tinysrgb&w=800",
  },

  // 6. NƯỚC NGỌT (Lon ướp lạnh đúng chuẩn)
  {
    id: "xa-xi",
    name: "Xá Xị",
    category: "nuoc-ngot",
    categoryLabel: "Nước ngọt",
    price: 27000,
    badge: "",
    description:
      "Lon nước ngọt hương thảo mộc xá xị ướp lạnh sâu, phục vụ kèm ly đá viên trong veo sảng khoái tức thì.",
    image:
      "https://www.bachhoaxanh.com/nuoc-ngot/nuoc-ngot-lon-mirinda-xa-xi-sleek-330ml",
  },
  {
    id: "pepsi",
    name: "Pepsi",
    category: "nuoc-ngot",
    categoryLabel: "Nước ngọt",
    price: 27000,
    badge: "",
    description:
      "Lon Pepsi có ga ướp lạnh sảng khoái, phục vụ kèm ly đá viên và lát chanh tươi tùy chọn.",
    image:
      "https://images.unsplash.com/photo-1629203849820-fdd70d49c38e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "sting",
    name: "Sting",
    category: "nuoc-ngot",
    categoryLabel: "Nước ngọt",
    price: 27000,
    badge: "",
    description:
      "Lon nước tăng lực Sting hương dâu đỏ ngọt thơm cùng gas sủi bọt mát lạnh, tiếp thêm hứng khởi tức thì.",
    image:
      "https://www.google.com/imgres?q=sting&imgurl=https%3A%2F%2Fcdnv2.tgdd.vn%2Fbhx-static%2Fbhx%2FProducts%2FImages%2F3226%2F76519%2Fbhx%2Fnuoc-tang-luc-sting-dau-sleek-lon-330ml_202509291421449068.jpg&imgrefurl=https%3A%2F%2Fwww.bachhoaxanh.com%2Fnuoc-tang-luc%2Fnuoc-tang-luc-sting-dau-sleek-lon-330ml&docid=uYDQQEFec79aIM&tbnid=RYHszFdSgmR9eM&vet=12ahUKEwj53InJksqYAxV24TgGHZt0N3UQnPAOegQIMBAA..i&w=1024&h=768&hcb=2&ved=2ahUKEwj53InJksqYAxV24TgGHZt0N3UQnPAOegQIMBAA",
  },
  {
    id: "redbull",
    name: "Redbull",
    category: "nuoc-ngot",
    categoryLabel: "Nước ngọt",
    price: 30000,
    badge: "",
    description:
      "Lon nước tăng lực Redbull ướp lạnh đậm đà cùng đá viên, giúp tỉnh táo và nạp nhanh năng lượng làm việc.",
    image:
      "https://images.unsplash.com/photo-1570526427001-9d80d114054d?auto=format&fit=crop&w=800&q=80",
  },
];

/* ==========================================================================
   Application State & Helpers
   ========================================================================== */
const STORAGE_KEY = "the_amor_order_list_v1";

const state = {
  activeCategory: "all",
  searchQuery: "",
  onlyFeatured: false,
  orderList: loadOrderList(),
  modalItem: null,
  modalIce: "Đá vừa",
  modalSugar: "70% đường",
  modalQty: 1,
};

function loadOrderList() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveOrderList() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.orderList));
  } catch {
    // Ignore storage errors in private browsing mode
  }
}

function formatVND(amount) {
  return Number(amount).toLocaleString("vi-VN") + " VNĐ";
}

function normalizeVietnamese(str) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .trim();
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* ==========================================================================
   DOM References
   ========================================================================== */
const siteHeader = document.querySelector(".site-header");
const mainNav = document.getElementById("main-nav");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const navLinks = document.querySelectorAll(".nav-link");

const filterTabsEl = document.getElementById("filter-tabs");
const featuredToggleBtn = document.getElementById("featured-toggle-btn");
const searchInput = document.getElementById("menu-search-input");
const searchClearBtn = document.getElementById("search-clear-btn");
const menuGridEl = document.getElementById("menu-grid");
const menuEmptyEl = document.getElementById("menu-empty");
const menuResultCountEl = document.getElementById("menu-result-count");
const resetFiltersBtn = document.getElementById("reset-filters-btn");
const heroBestsellerBtn = document.getElementById("hero-bestseller-btn");

const itemModal = document.getElementById("item-modal");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalImg = document.getElementById("modal-item-img");
const modalBadge = document.getElementById("modal-item-badge");
const modalCategory = document.getElementById("modal-item-category");
const modalName = document.getElementById("modal-item-name");
const modalPrice = document.getElementById("modal-item-price");
const modalDesc = document.getElementById("modal-item-desc");
const iceOptionsEl = document.getElementById("ice-options");
const sugarOptionsEl = document.getElementById("sugar-options");
const modalNoteInput = document.getElementById("modal-note-input");
const modalQtyMinus = document.getElementById("modal-qty-minus");
const modalQtyPlus = document.getElementById("modal-qty-plus");
const modalQtyValue = document.getElementById("modal-qty-value");
const modalSubtotal = document.getElementById("modal-subtotal");
const modalAddBtn = document.getElementById("modal-add-btn");

const openDrawerBtn = document.getElementById("open-drawer-btn");
const orderCountBadge = document.getElementById("order-count-badge");
const drawerBackdrop = document.getElementById("order-drawer-backdrop");
const orderDrawer = document.getElementById("order-drawer");
const drawerCloseBtn = document.getElementById("drawer-close-btn");
const drawerItemsContainer = document.getElementById("drawer-items-container");
const drawerFooter = document.getElementById("drawer-footer");
const drawerTotalQty = document.getElementById("drawer-total-qty");
const drawerTotalPrice = document.getElementById("drawer-total-price");
const orderCustomerInput = document.getElementById("order-customer-input");
const copyOrderBtn = document.getElementById("copy-order-btn");
const previewTicketBtn = document.getElementById("preview-ticket-btn");
const clearOrderBtn = document.getElementById("clear-order-btn");
const ticketPreviewBox = document.getElementById("ticket-preview-box");
const ticketPreviewText = document.getElementById("ticket-preview-text");
const closeTicketPreview = document.getElementById("close-ticket-preview");

const bookingForm = document.getElementById("booking-form");
const toastEl = document.getElementById("toast");

let toastTimer = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2800);
}

/* ==========================================================================
   Render Filter Tabs & Menu Grid
   ========================================================================== */
function getCategoryCount(catId) {
  if (catId === "all") return menuItems.length;
  return menuItems.filter((item) => item.category === catId).length;
}

function renderFilterTabs() {
  filterTabsEl.innerHTML = CATEGORIES.map((cat) => {
    const isActive = state.activeCategory === cat.id;
    const count = getCategoryCount(cat.id);
    return `
      <button
        type="button"
        class="filter-tab ${isActive ? "active" : ""}"
        data-category="${cat.id}"
        role="tab"
        aria-selected="${isActive}"
      >
        <span>${cat.label}</span>
        <span class="filter-tab-count">${count}</span>
      </button>
    `;
  }).join("");
}

function getFilteredMenuItems() {
  const queryNorm = normalizeVietnamese(state.searchQuery);
  return menuItems.filter((item) => {
    const matchesCat = state.activeCategory === "all" || item.category === state.activeCategory;
    const matchesFeatured = !state.onlyFeatured || Boolean(item.badge);
    if (!matchesCat || !matchesFeatured) return false;
    if (!queryNorm) return true;

    const haystack = normalizeVietnamese(`${item.name} ${item.categoryLabel} ${item.description}`);
    return haystack.includes(queryNorm);
  });
}

function renderMenuGrid() {
  const filtered = getFilteredMenuItems();

  if (filtered.length === 0) {
    menuGridEl.innerHTML = "";
    menuEmptyEl.hidden = false;
    menuResultCountEl.textContent = "Không có món nào khớp bộ lọc hiện tại";
    return;
  }

  menuEmptyEl.hidden = true;
  const activeCatObj = CATEGORIES.find((c) => c.id === state.activeCategory);
  const catLabel = activeCatObj ? activeCatObj.label : "Tất cả";
  menuResultCountEl.textContent = `Đang hiển thị ${filtered.length} món (${catLabel}${
    state.onlyFeatured ? " · Best-Seller / Signature" : ""
  })`;

  menuGridEl.innerHTML = filtered
    .map((item) => {
      const badgeClass =
        item.badge === "Best Seller" ? "bestseller" : item.badge === "Signature" ? "signature" : "";
      const badgeMarkup = item.badge
        ? `<span class="drink-highlight-badge ${badgeClass}">${escapeHtml(item.badge)}</span>`
        : "";

      return `
        <article class="drink-card" data-item-id="${item.id}">
          <div class="drink-card-media" data-action="detail" data-id="${item.id}">
            <img
              src="${item.image}"
              alt="${escapeHtml(item.name)} - THE AMOR Coffee & More"
              loading="lazy"
              onerror="handleImgError(this)"
            />
            <div class="drink-badges">
              <span class="drink-cat-pill">${escapeHtml(item.categoryLabel)}</span>
              ${badgeMarkup}
            </div>
          </div>
          <div class="drink-card-body">
            <div class="drink-title-row">
              <h3 class="drink-name" data-action="detail" data-id="${item.id}">${escapeHtml(item.name)}</h3>
              <span class="drink-price">${formatVND(item.price)}</span>
            </div>
            <p class="drink-desc">${escapeHtml(item.description)}</p>
            <div class="drink-actions">
              <button type="button" class="btn-card-detail" data-action="detail" data-id="${item.id}">
                Tùy chỉnh
              </button>
              <button type="button" class="btn-card-add" data-action="quick-add" data-id="${item.id}">
                + Thêm vào phiếu
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

/* ==========================================================================
   Item Customization Modal
   ========================================================================== */
function openItemModal(itemId) {
  const item = menuItems.find((m) => m.id === itemId);
  if (!item) return;

  state.modalItem = item;
  state.modalIce = "Đá vừa";
  state.modalSugar = "70% đường";
  state.modalQty = 1;

  modalImg.dataset.fallbackStep = "0";
  modalImg.onerror = function () {
    handleImgError(this);
  };
  modalImg.src = item.image;
  modalImg.alt = `${item.name} - THE AMOR`;

  if (item.badge) {
    modalBadge.textContent = item.badge;
    modalBadge.className = `modal-badge ${
      item.badge === "Best Seller" ? "bestseller" : "signature"
    }`;
    modalBadge.hidden = false;
  } else {
    modalBadge.hidden = true;
  }

  modalCategory.textContent = item.categoryLabel;
  modalName.textContent = item.name;
  modalPrice.textContent = formatVND(item.price);
  modalDesc.textContent = item.description;
  modalNoteInput.value = "";

  syncModalOptions();
  updateModalSubtotal();

  itemModal.hidden = false;
  itemModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeItemModal() {
  itemModal.hidden = true;
  itemModal.setAttribute("aria-hidden", "true");
  state.modalItem = null;
  if (!orderDrawer.classList.contains("open")) {
    document.body.style.overflow = "";
  }
}

function syncModalOptions() {
  iceOptionsEl.querySelectorAll(".option-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.ice === state.modalIce);
  });
  sugarOptionsEl.querySelectorAll(".option-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.sugar === state.modalSugar);
  });
  modalQtyValue.textContent = state.modalQty;
}

function updateModalSubtotal() {
  if (!state.modalItem) return;
  modalSubtotal.textContent = formatVND(state.modalItem.price * state.modalQty);
}

/* ==========================================================================
   Order List & Drawer
   ========================================================================== */
function addToOrder(item, options = {}) {
  const ice = options.ice || "Đá vừa";
  const sugar = options.sugar || "70% đường";
  const note = (options.note || "").trim();
  const qty = Math.max(1, Number(options.qty || 1));

  const key = `${item.id}__${ice}__${sugar}__${note.toLowerCase()}`;
  const existing = state.orderList.find((entry) => entry.key === key);

  if (existing) {
    existing.qty += qty;
  } else {
    state.orderList.push({
      key,
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      ice,
      sugar,
      note,
      qty,
    });
  }

  saveOrderList();
  renderOrderDrawer();
  triggerBadgeBump();
  showToast(`Đã thêm "${item.name}" vào phiếu chọn món`);
}

function triggerBadgeBump() {
  openDrawerBtn.classList.remove("bump");
  void openDrawerBtn.offsetWidth;
  openDrawerBtn.classList.add("bump");
}

function getOrderTotals() {
  return state.orderList.reduce(
    (acc, entry) => {
      acc.qty += entry.qty;
      acc.price += entry.price * entry.qty;
      return acc;
    },
    { qty: 0, price: 0 }
  );
}

function renderOrderDrawer() {
  const totals = getOrderTotals();
  orderCountBadge.textContent = totals.qty;
  drawerTotalQty.textContent = totals.qty;
  drawerTotalPrice.textContent = formatVND(totals.price);

  if (state.orderList.length === 0) {
    drawerFooter.hidden = true;
    ticketPreviewBox.hidden = true;
    drawerItemsContainer.innerHTML = `
      <div class="drawer-empty">
        <strong>Phiếu chọn món đang trống</strong>
        <p>Hãy chọn những ly cà phê hoặc trà trái cây yêu thích từ thực đơn THE AMOR để tạm tính tiền nhé.</p>
      </div>
    `;
    return;
  }

  drawerFooter.hidden = false;
  drawerItemsContainer.innerHTML = state.orderList
    .map((entry, idx) => {
      const noteText = entry.note ? ` · Ghi chú: ${escapeHtml(entry.note)}` : "";
      return `
        <div class="order-item" data-index="${idx}">
          <img
            src="${entry.image}"
            alt="${escapeHtml(entry.name)}"
            class="order-item-img"
            loading="lazy"
            onerror="handleImgError(this)"
          />
          <div class="order-item-info">
            <div class="order-item-top">
              <span class="order-item-name">${escapeHtml(entry.name)}</span>
              <button
                type="button"
                class="order-item-remove"
                data-action="remove"
                data-index="${idx}"
                aria-label="Xóa ${escapeHtml(entry.name)}"
              >Xóa</button>
            </div>
            <p class="order-item-options">${escapeHtml(entry.ice)} · ${escapeHtml(entry.sugar)}${noteText}</p>
            <div class="order-item-bottom">
              <span class="order-item-price">${formatVND(entry.price * entry.qty)}</span>
              <div class="mini-stepper">
                <button type="button" data-action="dec" data-index="${idx}" aria-label="Giảm số lượng">&minus;</button>
                <span>${entry.qty}</span>
                <button type="button" data-action="inc" data-index="${idx}" aria-label="Tăng số lượng">+</button>
              </div>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  if (!ticketPreviewBox.hidden) {
    ticketPreviewText.textContent = buildOrderSummaryText();
  }
}

function buildOrderSummaryText() {
  const totals = getOrderTotals();
  const customerInfo = orderCustomerInput.value.trim();
  const now = new Date();
  const timeStr = now.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });

  const lines = [
    "==================================",
    "   THE AMOR - COFFEE & MORE",
    "   Coffee Roastery · Phiếu Đặt Món",
    "==================================",
    `Thời gian: ${timeStr}`,
  ];

  if (customerInfo) {
    lines.push(`Khách / Bàn: ${customerInfo}`);
  }

  lines.push("----------------------------------");

  state.orderList.forEach((entry, index) => {
    const notePart = entry.note ? ` (${entry.note})` : "";
    lines.push(`${index + 1}. ${entry.name} x${entry.qty} - ${formatVND(entry.price * entry.qty)}`);
    lines.push(`   [${entry.ice} | ${entry.sugar}]${notePart}`);
  });

  lines.push("----------------------------------");
  lines.push(`Tổng số lượng: ${totals.qty} ly`);
  lines.push(`TỔNG TẠM TÍNH: ${formatVND(totals.price)}`);
  lines.push("==================================");
  lines.push("Cảm ơn bạn đã chọn THE AMOR!");

  return lines.join("\n");
}

function openOrderDrawer() {
  drawerBackdrop.hidden = false;
  orderDrawer.classList.add("open");
  orderDrawer.setAttribute("aria-hidden", "false");
  openDrawerBtn.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
}

function closeOrderDrawer() {
  orderDrawer.classList.remove("open");
  orderDrawer.setAttribute("aria-hidden", "true");
  openDrawerBtn.setAttribute("aria-expanded", "false");
  drawerBackdrop.hidden = true;
  if (itemModal.hidden) {
    document.body.style.overflow = "";
  }
}

async function copyOrderSummary() {
  if (state.orderList.length === 0) return;
  const text = buildOrderSummaryText();

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    showToast("Đã sao chép phiếu đặt món! Sẵn sàng dán gửi Zalo / Messenger.");
  } catch {
    ticketPreviewText.textContent = text;
    ticketPreviewBox.hidden = false;
    showToast("Đã hiển thị phiếu tóm tắt bên dưới để bạn sao chép.");
  }
}

/* ==========================================================================
   Event Listeners
   ========================================================================== */
function initEvents() {
  // Sticky header shadow & active nav link on scroll
  window.addEventListener(
    "scroll",
    () => {
      siteHeader.classList.toggle("scrolled", window.scrollY > 12);

      const scrollPos = window.scrollY + 130;
      document.querySelectorAll("main section[id]").forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");
        if (scrollPos >= top && scrollPos < top + height) {
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { passive: true }
  );

  // Mobile navigation toggle
  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Hero Best-Seller button
  heroBestsellerBtn.addEventListener("click", () => {
    state.activeCategory = "all";
    state.onlyFeatured = true;
    state.searchQuery = "";
    searchInput.value = "";
    searchClearBtn.hidden = true;
    featuredToggleBtn.classList.add("active");
    featuredToggleBtn.setAttribute("aria-pressed", "true");
    renderFilterTabs();
    renderMenuGrid();
    document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
  });

  // Filter Tabs
  filterTabsEl.addEventListener("click", (e) => {
    const tab = e.target.closest(".filter-tab");
    if (!tab) return;
    state.activeCategory = tab.dataset.category;
    renderFilterTabs();
    renderMenuGrid();
  });

  // Best-Seller / Signature toggle
  featuredToggleBtn.addEventListener("click", () => {
    state.onlyFeatured = !state.onlyFeatured;
    featuredToggleBtn.classList.toggle("active", state.onlyFeatured);
    featuredToggleBtn.setAttribute("aria-pressed", String(state.onlyFeatured));
    renderMenuGrid();
  });

  // Live Search
  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    searchClearBtn.hidden = state.searchQuery.length === 0;
    renderMenuGrid();
  });

  searchClearBtn.addEventListener("click", () => {
    state.searchQuery = "";
    searchInput.value = "";
    searchClearBtn.hidden = true;
    searchInput.focus();
    renderMenuGrid();
  });

  resetFiltersBtn.addEventListener("click", () => {
    state.activeCategory = "all";
    state.onlyFeatured = false;
    state.searchQuery = "";
    searchInput.value = "";
    searchClearBtn.hidden = true;
    featuredToggleBtn.classList.remove("active");
    featuredToggleBtn.setAttribute("aria-pressed", "false");
    renderFilterTabs();
    renderMenuGrid();
  });

  // Menu Grid delegation (Detail & Quick Add)
  menuGridEl.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-action]");
    if (!trigger) return;
    const action = trigger.dataset.action;
    const id = trigger.dataset.id;
    const item = menuItems.find((m) => m.id === id);
    if (!item) return;

    if (action === "detail") {
      openItemModal(id);
    } else if (action === "quick-add") {
      addToOrder(item, { ice: "Đá vừa", sugar: "70% đường", qty: 1 });
    }
  });

  // Modal interactions
  modalCloseBtn.addEventListener("click", closeItemModal);
  itemModal.addEventListener("click", (e) => {
    if (e.target === itemModal) closeItemModal();
  });

  iceOptionsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".option-pill");
    if (!btn) return;
    state.modalIce = btn.dataset.ice;
    syncModalOptions();
  });

  sugarOptionsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".option-pill");
    if (!btn) return;
    state.modalSugar = btn.dataset.sugar;
    syncModalOptions();
  });

  modalQtyMinus.addEventListener("click", () => {
    if (state.modalQty > 1) {
      state.modalQty -= 1;
      syncModalOptions();
      updateModalSubtotal();
    }
  });

  modalQtyPlus.addEventListener("click", () => {
    if (state.modalQty < 50) {
      state.modalQty += 1;
      syncModalOptions();
      updateModalSubtotal();
    }
  });

  modalAddBtn.addEventListener("click", () => {
    if (!state.modalItem) return;
    addToOrder(state.modalItem, {
      ice: state.modalIce,
      sugar: state.modalSugar,
      note: modalNoteInput.value,
      qty: state.modalQty,
    });
    closeItemModal();
  });

  // Order Drawer interactions
  openDrawerBtn.addEventListener("click", openOrderDrawer);
  drawerCloseBtn.addEventListener("click", closeOrderDrawer);
  drawerBackdrop.addEventListener("click", closeOrderDrawer);

  drawerItemsContainer.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const idx = Number(btn.dataset.index);
    const entry = state.orderList[idx];
    if (!entry) return;

    const action = btn.dataset.action;
    if (action === "inc") {
      entry.qty += 1;
    } else if (action === "dec") {
      if (entry.qty > 1) {
        entry.qty -= 1;
      } else {
        state.orderList.splice(idx, 1);
      }
    } else if (action === "remove") {
      state.orderList.splice(idx, 1);
    }

    saveOrderList();
    renderOrderDrawer();
  });

  orderCustomerInput.addEventListener("input", () => {
    if (!ticketPreviewBox.hidden) {
      ticketPreviewText.textContent = buildOrderSummaryText();
    }
  });

  copyOrderBtn.addEventListener("click", copyOrderSummary);

  previewTicketBtn.addEventListener("click", () => {
    if (state.orderList.length === 0) return;
    ticketPreviewText.textContent = buildOrderSummaryText();
    ticketPreviewBox.hidden = !ticketPreviewBox.hidden;
  });

  closeTicketPreview.addEventListener("click", () => {
    ticketPreviewBox.hidden = true;
  });

  clearOrderBtn.addEventListener("click", () => {
    if (state.orderList.length === 0) return;
    state.orderList = [];
    saveOrderList();
    renderOrderDrawer();
    showToast("Đã xóa toàn bộ phiếu chọn món");
  });

  // Escape key closes modal / drawer
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!itemModal.hidden) closeItemModal();
      if (orderDrawer.classList.contains("open")) closeOrderDrawer();
    }
  });

  // Booking form submission
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("booking-name").value.trim();
    const guests = document.getElementById("booking-guests").value;
    const time = document.getElementById("booking-time").value;

    showToast(`Cảm ơn ${name}! THE AMOR đã ghi nhận giữ chỗ (${guests} lúc ${time}).`);
    bookingForm.reset();
    document.getElementById("booking-time").value = "09:30";
  });
}

/* ==========================================================================
   Init
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  renderFilterTabs();
  renderMenuGrid();
  renderOrderDrawer();
  initEvents();
});
