
const SHOP_CONFIG = {
  name: "น้อย vs วัด shop ",
  announcement: "🔥 ยินดีต้อนรับสู่ น้อย vs วัด shop  บริการขายไก่ตัน กดเกมพาส และเติมเกมราคาถูก ระบบอัตโนมัติ 24 ชม.",
  stats: [
    { label: "สมาชิกทั้งหมด", value: "น้อยวัด", icon: "👥" },
    { label: "ยอดขายทั้งหมด", value: "น้อยวัด", icon: "🛒" },
    { label: "สินค้าพร้อมขาย", value: "น้อยวัด", icon: "📦" },
    { label: "ระบบอัตโนมัติ", value: "น้อยวัด", icon: "⚡" }
  ]
};

// ข้อมูลแบนเนอร์สไลด์หน้าแรก (เปลี่ยน image เป็นรูปของตัวเอง เช่น "img/banner1.jpg")
const BANNERS = [
  {
    badge: "โปรโมชั่นมาแรง",
    title: "น้อยวัด",
    subtitle: "การันตีของในตัวครบ พร้อมจัดส่งอัตโนมัติทันทีหลังชำระเงิน",
    btnText: "เลือกซื้อเลย",
    link: "shop.html?cat=bloxfruits",
    image: "https://cdn.phototourl.com/anon/2026-12-29-5a6a1dd2-fc69-47ed-8596-64c1d5685e2e.jpg"
  },
  {
    badge: "บริการไนท์",
    title: "น้อยวัด",
    subtitle: "เติมไนท์ ROV / Robux เรทคุ้มกว่าเติมเอง ปลอดภัย 100%",
    btnText: "ดูบริการทั้งหมด",
    link: "shop.html?cat=topup",
    image: "https://cdn.phototourl.com/anon/2026-12-29-5a6a1dd2-fc69-47ed-8596-64c1d5685e2e.jpg"
  }
];

// ข้อมูลหมวดหมู่สินค้า
const CATEGORIES = [
  {
    id: "bloxfruits",
    name: "ไก่ตัน ไนท์",
    desc: "ไอดีไนท์เวลตัน หมัดครบ ดาบคู่ การันตี 100%",
    image: "https://cdn.phototourl.com/anon/2026-12-29-5a6a1dd2-fc69-47ed-8596-64c1d5685e2e.jpg"
  },
  {
    id: "gamepass",
    name: "บริการไนท์กดเกมพาส",
    desc: "กดไว เรทถูก ไม่ต้องรอคิวนาน",
    image: "https://cdn.phototourl.com/anon/2026-12-29-5a6a1dd2-fc69-47ed-8596-64c1d5685e2e.jpg"
  },
  {
    id: "topup",
    name: "เติมเกม / คูปอง เย็ดตูดไนท์",
    desc: "ROV, Valorant, Free Fire ใช้แค่ UID",
    image: "https://cdn.phototourl.com/anon/2026-12-29-5a6a1dd2-fc69-47ed-8596-64c1d5685e2e.jpg"
  },
  {
    id: "random",
    name: "กล่องสุ่มไอดี",
    desc: "ลุ้นไอดีแรร์ตูดไนท์ ราคาเริ่มต้นหลักสิบ",
    image: "https://cdn.phototourl.com/anon/2026-12-29-5a6a1dd2-fc69-47ed-8596-64c1d5685e2e.jpg"
  }
];

// ข้อมูลสินค้าทั้งหมด
const PRODUCTS = [
  {
    id: 1,
    category: "bloxfruits",
    name: "ไนท์ เวลตัน",
    price: 99,
    stock: 25,
    badge: "ขายดี",
    featured: true,
    image: "https://cdn.phototourl.com/anon/2026-12-29-5a6a1dd2-fc69-47ed-8596-64c1d5685e2e.jpg",
    desc: "ได้รับ ID + PASS ทันทีหลังสั่งซื้อ\n⚠️ โปรดเปลี่ยนรหัสผ่านและผูกอีเมลทันทีหลังได้รับไอดี",
    demoAccount: "ID: redshop_bf01 | PASS: Bf@998877"
  },
  {
    id: 2,
    category: "bloxfruits",
    name: "ไก่ตันสุ่มเผ่า V4 + ผลตื่นในตัว ไนท์ V4",
    price: 149,
    stock: 12,
    badge: "แนะนำ",
    featured: true,
    image: "https://cdn.phototourl.com/anon/2026-12-29-5a6a1dd2-fc69-47ed-8596-64c1d5685e2e.jpg",
    desc: "การันตีเผ่า V4 พร้อมใช้งาน เงินเบลีและแฟรกเมนต์แน่นๆ",
    demoAccount: "ID: redshop_v402 | PASS: RaceV4#2026"
  },
  {
    id: 3,
    category: "gamepass",
    name: "กดเกมพาส 2x Mastery (ส่งเป็น Gift)",
    price: 120,
    stock: 50,
    badge: "ส่งไว",
    featured: true,
    image: "https://cdn.phototourl.com/anon/2026-12-29-5a6a1dd2-fc69-47ed-8596-64c1d5685e2e.jpg",
    desc: "ใช้แค่ชื่อตัวละคร ไม่ต้องให้รหัสผ่าน จัดส่งภายใน 5-15 นาที",
    demoAccount: "รหัสคิวออเดอร์: GP-88421 (ติดต่อแอดมินรับของ)"
  },
  {
    id: 4,
    category: "topup",
    name: "เติมคูปอง ROV 370 คูปอง (ใช้ OpenID)",
    price: 285,
    stock: 99,
    badge: "สุดคุ้ม",
    featured: true,
    image: "https://cdn.phototourl.com/anon/2026-12-29-5a6a1dd2-fc69-47ed-8596-64c1d5685e2e.jpg",
    desc: "เติมผ่าน OpenID เท่านั้น คูปองเข้าภายใน 10 นาที",
    demoAccount: "รหัสเติมสำเร็จ: ROV-370-OK"
  },
  {
    id: 5,
    category: "random",
    name: "กล่องสุ่มไก่ตัน ลุ้นผลถาวร",
    price: 29,
    stock: 100,
    badge: "ลุ้นแรร์",
    featured: false,
    image: "https://cdn.phototourl.com/anon/2026-12-29-5a6a1dd2-fc69-47ed-8596-64c1d5685e2e.jpg",
    desc: "การันตีได้ไอดีเล่นได้จริง 100% ลุ้นรับผลถาวรและดาบแรร์",
    demoAccount: "ID: red_rnd772 | PASS: Lucky#29"
  },
  {
    id: 6,
    category: "random",
    name: "กล่องสุ่มไอดี 0 บาท (กิจกรรม 21.00 น.)",
    price: 0,
    stock: 0,
    badge: "กิจกรรม",
    featured: false,
    image: "https://cdn.phototourl.com/anon/2026-12-29-5a6a1dd2-fc69-47ed-8596-64c1d5685e2e.jpg",
    desc: "ลงของทุกวันเวลา 21.00 น. รีบกดก่อนหมด!",
    demoAccount: "ID: free_event01 | PASS: Free1234"
  }
];