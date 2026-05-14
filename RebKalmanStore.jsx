import { useState, useEffect, useRef } from "react";

// ─── DESIGN TOKENS ───────────────────────────────────────────────────────────
const C = {
  parchment: "#F9F7F2",
  ink: "#1A1A1A",
  gold: "#8C7356",
  goldDark: "#6B5640",
  linen: "#E5E0D5",
  muted: "#9B9B9B",
  muted2: "#6B6B6B",
  badge: "#EDEAE4",
  badgeText: "#7A7060",
};

// ─── GOOGLE FONTS ─────────────────────────────────────────────────────────────
const FontLink = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@400;500;600&display=swap');
    
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: ${C.parchment}; color: ${C.ink}; font-family: 'Inter', sans-serif; }
    
    .font-display { font-family: 'Cormorant Garamond', serif; }
    
    .btn-gold {
      background: ${C.gold}; color: #fff; border: none; border-radius: 9999px;
      padding: 10px 22px; cursor: pointer; font-family: 'Inter', sans-serif;
      font-size: 13px; font-weight: 500; transition: background 0.18s;
      display: inline-flex; align-items: center; gap: 6px;
    }
    .btn-gold:hover { background: ${C.goldDark}; }
    .btn-gold:disabled { background: #C5BDB0; cursor: not-allowed; }
    
    .btn-outline {
      background: #fff; color: #3D3D3D; border: 1px solid #D0C9BF;
      border-radius: 9999px; padding: 10px 22px; cursor: pointer;
      font-family: 'Inter', sans-serif; font-size: 13px; font-weight: 500;
      transition: background 0.18s, border-color 0.18s, color 0.18s;
      display: inline-flex; align-items: center; gap: 6px;
    }
    .btn-outline:hover { background: #F0EDE8; border-color: ${C.gold}; color: ${C.gold}; }
    
    .btn-ghost {
      background: transparent; border: none; cursor: pointer;
      font-family: 'Inter', sans-serif; color: ${C.muted2};
      display: inline-flex; align-items: center; gap: 6px; padding: 6px 0;
      font-size: 13px; transition: color 0.15s;
    }
    .btn-ghost:hover { color: ${C.gold}; }
    
    input, select, textarea {
      font-family: 'Inter', sans-serif;
      border: 1px solid ${C.linen}; border-radius: 8px;
      padding: 10px 14px; font-size: 14px; background: #fff;
      color: ${C.ink}; outline: none; width: 100%;
      transition: border-color 0.15s;
    }
    input:focus, select:focus, textarea:focus { border-color: ${C.gold}; }
    
    .card {
      background: #fff; border-radius: 16px;
      box-shadow: 0 2px 12px rgba(0,0,0,0.07); overflow: hidden;
    }
    
    .drawer-backdrop {
      position: fixed; inset: 0; background: rgba(26,26,26,0.4);
      z-index: 200; animation: fadeIn 0.2s;
    }
    .drawer {
      position: fixed; top: 0; right: 0; height: 100vh;
      width: min(380px, 100vw); background: ${C.parchment};
      z-index: 201; display: flex; flex-direction: column;
      box-shadow: -4px 0 30px rgba(0,0,0,0.15);
      animation: slideIn 0.25s ease;
    }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }
    
    .modal-backdrop {
      position: fixed; inset: 0; background: rgba(26,26,26,0.6);
      z-index: 300; display: flex; align-items: center; justify-content: center;
      padding: 16px; animation: fadeIn 0.2s;
    }
    
    .pill-badge {
      display: inline-flex; align-items: center; gap: 6px;
      background: #EDEAE4; color: ${C.badgeText};
      border-radius: 9999px; padding: 3px 12px; font-size: 11px;
      font-weight: 500; letter-spacing: 0.05em; text-transform: uppercase;
    }
    
    .qty-btn {
      width: 28px; height: 28px; border-radius: 9999px;
      border: 1px solid ${C.linen}; background: #fff;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer; font-size: 16px; color: ${C.ink};
      transition: border-color 0.15s;
    }
    .qty-btn:hover { border-color: ${C.gold}; color: ${C.gold}; }
    
    .nav-fixed {
      position: fixed; top: 0; left: 0; right: 0; z-index: 100;
      background: ${C.parchment}; border-bottom: 1px solid ${C.linen};
      height: 60px; display: flex; align-items: center;
      padding: 0 24px; justify-content: space-between;
    }
    
    .section-label {
      font-family: 'Inter', sans-serif; font-size: 11px; font-weight: 600;
      letter-spacing: 0.12em; text-transform: uppercase; color: ${C.gold};
    }
    
    .gold-line {
      width: 40px; height: 1px; background: ${C.gold}; margin: 8px auto;
    }
    
    .book-card-img {
      width: 100%; aspect-ratio: 3/4; object-fit: cover;
      border-radius: 10px; display: block;
      box-shadow: 0 4px 16px rgba(0,0,0,0.12);
      cursor: pointer; transition: transform 0.2s, box-shadow 0.2s;
    }
    .book-card-img:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,0.16); }
    
    .status-pending { background: #FEF3C7; color: #92400E; }
    .status-paid { background: #D1FAE5; color: #065F46; }
    .status-shipped { background: #DBEAFE; color: #1E40AF; }
    .status-cancelled { background: #FEE2E2; color: #991B1B; }
    
    @media (max-width: 640px) {
      .grid-books { grid-template-columns: repeat(2, 1fr) !important; }
      .grid-usb { grid-template-columns: repeat(2, 1fr) !important; }
    }
  `}</style>
);

// ─── DATA ─────────────────────────────────────────────────────────────────────
const BOOKS = [
  {
    id: 1, type: "book",
    title: "Stories Told By Reb Kalman Krohn Volume 1",
    price: 24.99,
    image: "https://res.cloudinary.com/dwfxl0ugf/image/upload/q_auto,f_auto,w_800/v1778793220/Book_One_Cover_pqchtk.jpg",
    flipUrl: "https://view.flipdocs.com/?ID=10026177_352565",
    description: "Amazing Tales of Tzaddikim, alive with Yiras Shamayim, Emunah, and Middos Tovos.",
  },
  {
    id: 2, type: "book",
    title: "Stories Told By Reb Kalman Krohn Volume 2",
    price: 24.99,
    image: "https://res.cloudinary.com/dwfxl0ugf/image/upload/q_auto,f_auto,w_800/v1778793220/Book_Two_Cover_jo1mop.jpg",
    flipUrl: "https://view.flipdocs.com/?ID=10026177_252315",
    description: "Amazing Tales of Tzaddikim, alive with Yiras Shamayim, Emunah, and Middos Tovos.",
  },
  {
    id: 3, type: "book",
    title: "Stories Told By Reb Kalman Krohn Volume 3",
    price: 24.99,
    image: "https://res.cloudinary.com/dwfxl0ugf/image/upload/q_auto,f_auto,w_800/v1778793220/Book_Three_Cover_d7cbaz.jpg",
    flipUrl: "https://view.flipdocs.com/?ID=10026177_911562",
    description: "Amazing Tales of Tzaddikim, alive with Yiras Shamayim, Emunah, and Middos Tovos.",
  },
  {
    id: 4, type: "book",
    title: "Stories Told By Reb Kalman Krohn Volume 4",
    price: 24.99,
    image: "https://res.cloudinary.com/dwfxl0ugf/image/upload/q_auto,f_auto,w_800/v1778793220/Book_Four_Cover_u7zi3v.jpg",
    flipUrl: "https://view.flipdocs.com/?ID=10026177_294242",
    description: "Amazing Tales of Tzaddikim, alive with Yiras Shamayim, Emunah, and Middos Tovos.",
  },
  {
    id: 5, type: "book",
    title: "Stories Told By Reb Kalman Krohn Volume 5",
    price: 24.99,
    image: "https://res.cloudinary.com/dwfxl0ugf/image/upload/q_auto,f_auto,w_800/v1778793220/Book_Five_Cover_fndasn.jpg",
    flipUrl: "https://view.flipdocs.com/?ID=10026177_717626",
    description: "Amazing Tales of Tzaddikim, alive with Yiras Shamayim, Emunah, and Middos Tovos.",
  },
  {
    id: 6, type: "book",
    title: "Rav Kalman on Achila, Brachos, Birchas Hamazon, & Amein",
    price: 24.99,
    image: "https://res.cloudinary.com/dwfxl0ugf/image/upload/q_auto,f_auto,w_800/v1778793220/Rav_Kalman_on_Achila_Bracha_Birchas_Hamazon_And_Amen_gwffve.jpg",
    comingSoon: true,
    flipRoute: "/flipbooknew",
    description: "Coming Soon — a brand new series from Rav Kalman Krohn.",
  },
];

const USB_SERIES = [
  {
    id: 101, type: "usb",
    title: "Stories Told By Reb Kalman Krohn USB Series 1",
    price: 9.99,
    image: "https://res.cloudinary.com/dwfxl0ugf/image/upload/q_auto,f_auto,w_800/v1778793420/series_1_front_g1kuii.jpg",
    images: [
      "https://res.cloudinary.com/dwfxl0ugf/image/upload/q_auto,f_auto,w_800/v1778793420/series_1_front_g1kuii.jpg",
      "https://res.cloudinary.com/dwfxl0ugf/image/upload/q_auto,f_auto,w_800/v1778793549/Card_1_back_xuszfb.jpg",
    ],
    description: "A USB audio collection of 20 captivating stories, filled with Emunah, Yiras Shamayim, and Middos Tovos.",
  },
  {
    id: 102, type: "usb",
    title: "Stories Told By Reb Kalman Krohn USB Series 2",
    price: 9.99,
    image: "https://res.cloudinary.com/dwfxl0ugf/image/upload/q_auto,f_auto,w_800/v1778793420/series_2_front_gk9pol.jpg",
    images: [
      "https://res.cloudinary.com/dwfxl0ugf/image/upload/q_auto,f_auto,w_800/v1778793420/series_2_front_gk9pol.jpg",
      "https://res.cloudinary.com/dwfxl0ugf/image/upload/q_auto,f_auto,w_800/v1778793549/Card_2_back_wegene.jpg",
    ],
    description: "A USB audio collection of 20 captivating stories, filled with Emunah, Yiras Shamayim, and Middos Tovos.",
  },
  {
    id: 103, type: "usb",
    title: "Stories Told By Reb Kalman Krohn USB Series 3",
    price: 9.99,
    image: "https://res.cloudinary.com/dwfxl0ugf/image/upload/q_auto,f_auto,w_800/v1778793420/series_3_front_dq8pzd.jpg",
    images: [
      "https://res.cloudinary.com/dwfxl0ugf/image/upload/q_auto,f_auto,w_800/v1778793420/series_3_front_dq8pzd.jpg",
      "https://res.cloudinary.com/dwfxl0ugf/image/upload/q_auto,f_auto,w_800/v1778793450/Card_3_back_g9bmux.jpg",
    ],
    description: "A USB audio collection of 20 captivating stories, filled with Emunah, Yiras Shamayim, and Middos Tovos.",
  },
  {
    id: 104, type: "usb",
    title: "Stories Told By Reb Kalman Krohn USB Series 4",
    price: 9.99,
    image: "https://res.cloudinary.com/dwfxl0ugf/image/upload/q_auto,f_auto,w_800/v1778793420/series_4_front_en8jib.jpg",
    images: [
      "https://res.cloudinary.com/dwfxl0ugf/image/upload/q_auto,f_auto,w_800/v1778793420/series_4_front_en8jib.jpg",
      "https://res.cloudinary.com/dwfxl0ugf/image/upload/q_auto,f_auto,w_800/v1778793421/Card_4_back_v6n3tv.jpg",
    ],
    description: "A USB audio collection of 20 captivating stories, filled with Emunah, Yiras Shamayim, and Middos Tovos.",
  },
  {
    id: 105, type: "usb",
    title: "Stories Told By Reb Kalman Krohn USB Series 5",
    price: 9.99,
    image: "https://res.cloudinary.com/dwfxl0ugf/image/upload/q_auto,f_auto,w_800/v1778793419/series_5_front_rsmlfg.jpg",
    images: [
      "https://res.cloudinary.com/dwfxl0ugf/image/upload/q_auto,f_auto,w_800/v1778793419/series_5_front_rsmlfg.jpg",
      "https://res.cloudinary.com/dwfxl0ugf/image/upload/q_auto,f_auto,w_800/v1778793420/Card_5_back_ighb2q.jpg",
    ],
    description: "A USB audio collection of 20 captivating stories, filled with Emunah, Yiras Shamayim, and Middos Tovos.",
  },
];

const ALL_PRODUCTS = [...BOOKS, ...USB_SERIES];

// ─── ICONS ────────────────────────────────────────────────────────────────────
const Icon = {
  Book: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    </svg>
  ),
  Cart: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
    </svg>
  ),
  Bag: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
      <line x1="3" y1="6" x2="21" y2="6"/>
      <path d="M16 10a4 4 0 0 1-8 0"/>
    </svg>
  ),
  X: ({ size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  ),
  Trash: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
    </svg>
  ),
  Tag: () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
      <line x1="7" y1="7" x2="7.01" y2="7"/>
    </svg>
  ),
  Arrow: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
    </svg>
  ),
  Lock: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
    </svg>
  ),
  Card: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
      <line x1="1" y1="10" x2="23" y2="10"/>
    </svg>
  ),
  Check: () => (
    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
      <polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
  ),
  Chevron: ({ open }) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>
      <polyline points="6 9 12 15 18 9"/>
    </svg>
  ),
  Mail: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  ),
};

// ─── CART LOGIC ───────────────────────────────────────────────────────────────
function loadCart() {
  try { return JSON.parse(localStorage.getItem("cart_local") || "[]"); } catch { return []; }
}
function saveCart(cart) {
  try { localStorage.setItem("cart_local", JSON.stringify(cart)); } catch {}
}

// ─── PROMO CODES (mock) ───────────────────────────────────────────────────────
const MOCK_PROMOS = [
  { code: "WELCOME10", discount_percent: 10, active: true },
  { code: "SAVE20", discount_percent: 20, active: true },
];

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function QtySelector({ qty, onChange }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <button className="qty-btn" onClick={() => onChange(Math.max(1, qty - 1))}>−</button>
      <span style={{ minWidth: 24, textAlign: "center", fontSize: 14, fontWeight: 500 }}>{qty}</span>
      <button className="qty-btn" onClick={() => onChange(qty + 1)}>+</button>
    </div>
  );
}

function PromoInput({ onApply, applied, onRemove }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const apply = () => {
    const promo = MOCK_PROMOS.find(p => p.code === code.trim().toUpperCase() && p.active);
    if (promo) { onApply(promo); setCode(""); setError(""); }
    else setError("Invalid or expired promo code.");
  };

  return (
    <div>
      {applied ? (
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          background: "#FDF8F0", border: `1px solid ${C.gold}`, borderRadius: 9999,
          padding: "8px 16px",
        }}>
          <span style={{ color: C.gold, fontSize: 13, fontWeight: 500 }}>
            <Icon.Tag /> {applied.code} — {applied.discount_percent}% off applied
          </span>
          <button onClick={onRemove} style={{ background: "none", border: "none", cursor: "pointer", color: C.muted, marginLeft: 8 }}>
            <Icon.X size={14} />
          </button>
        </div>
      ) : (
        <div>
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ position: "relative", flex: 1 }}>
              <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: C.muted }}>
                <Icon.Tag />
              </span>
              <input
                value={code} onChange={e => setCode(e.target.value)}
                onKeyDown={e => e.key === "Enter" && apply()}
                placeholder="Promo code" style={{ paddingLeft: 34, borderRadius: 9999 }}
              />
            </div>
            <button className="btn-gold" onClick={apply} style={{ whiteSpace: "nowrap", background: C.ink }}>Apply</button>
          </div>
          {error && <p style={{ color: "#DC2626", fontSize: 12, marginTop: 4 }}>{error}</p>}
        </div>
      )}
    </div>
  );
}

function CartDrawer({ cart, setCart, onClose, onCheckout }) {
  const [promo, setPromo] = useState(null);

  const removeItem = (id) => {
    const updated = cart.filter(i => i.id !== id);
    setCart(updated); saveCart(updated);
  };

  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const discount = promo ? subtotal * (promo.discount_percent / 100) : 0;
  const total = subtotal - discount;

  return (
    <>
      <div className="drawer-backdrop" onClick={onClose} />
      <div className="drawer">
        {/* Header */}
        <div style={{ padding: "16px 20px", borderBottom: `1px solid ${C.linen}`, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ color: C.gold }}><Icon.Bag /></span>
          <span className="font-display" style={{ fontSize: 22, fontWeight: 300, flex: 1 }}>Your Cart</span>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: C.muted2, padding: 4 }}>
            <Icon.X />
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", paddingTop: 60, color: C.muted }}>
              <div style={{ color: C.linen, marginBottom: 12 }}><Icon.Bag /></div>
              <p style={{ fontWeight: 500, color: C.muted2 }}>Your cart is empty</p>
              <p style={{ fontSize: 13, marginTop: 4 }}>Add a volume to get started</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {cart.map(item => (
                <div key={item.id} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <img src={item.image} alt={item.title} style={{ width: 64, borderRadius: 8, boxShadow: "0 2px 8px rgba(0,0,0,0.1)", flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 13, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.title}</p>
                    <p style={{ fontSize: 13, color: C.gold, marginTop: 2 }}>${(item.price * item.quantity).toFixed(2)}</p>
                    <p style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>Qty: {item.quantity}</p>
                  </div>
                  <button onClick={() => removeItem(item.id)} style={{ background: "none", border: "none", cursor: "pointer", color: C.muted, padding: 4 }}>
                    <Icon.Trash />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{ padding: "16px 20px", borderTop: `1px solid ${C.linen}`, display: "flex", flexDirection: "column", gap: 12 }}>
            <PromoInput applied={promo} onApply={setPromo} onRemove={() => setPromo(null)} />
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {promo && (
                <>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: C.muted2 }}>
                    <span>Subtotal</span><span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: C.gold }}>
                    <span>Discount ({promo.discount_percent}%)</span><span>−${discount.toFixed(2)}</span>
                  </div>
                </>
              )}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="font-display" style={{ fontSize: 20, fontWeight: 400 }}>Total</span>
                <span className="font-display" style={{ fontSize: 24, fontWeight: 500 }}>${total.toFixed(2)}</span>
              </div>
            </div>
            <button className="btn-gold" onClick={() => onCheckout(cart, promo)}
              style={{ width: "100%", justifyContent: "center", padding: "13px", letterSpacing: "0.08em", textTransform: "uppercase", fontSize: 13 }}>
              Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}

function ContactModal({ onClose }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const send = async () => {
    if (!form.message.trim()) return;
    setSending(true);
    await new Promise(r => setTimeout(r, 1000));
    setSending(false); setSent(true);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="card" style={{ maxWidth: 440, width: "100%", padding: 32, position: "relative" }}
        onClick={e => e.stopPropagation()}>
        <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", cursor: "pointer", color: C.muted2 }}>
          <Icon.X />
        </button>
        {sent ? (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>✉️</div>
            <h2 className="font-display" style={{ fontSize: 28, fontWeight: 300, marginBottom: 8 }}>Message Sent!</h2>
            <p style={{ color: C.muted2, marginBottom: 20 }}>We'll be in touch soon.</p>
            <button className="btn-gold" onClick={onClose}>Close</button>
          </div>
        ) : (
          <>
            <h2 className="font-display" style={{ fontSize: 28, fontWeight: 300, marginBottom: 4 }}>Contact Us</h2>
            <p style={{ color: C.muted2, fontSize: 14, marginBottom: 20 }}>We'd love to hear from you.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <input placeholder="Name (optional)" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              <input placeholder="Email (optional)" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              <div>
                <textarea rows={5} placeholder="Your message" value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value.slice(0, 1000) })}
                  style={{ resize: "vertical" }} />
                <p style={{ textAlign: "right", fontSize: 11, color: C.muted, marginTop: 2 }}>{form.message.length}/1000</p>
              </div>
            </div>
            <button className="btn-gold" onClick={send} disabled={sending || !form.message.trim()}
              style={{ width: "100%", justifyContent: "center", marginTop: 16, padding: 13 }}>
              {sending ? "Sending..." : "Send Message"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function FlipbookModal({ url, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <div className="modal-backdrop" style={{ background: "rgba(26,26,26,0.92)" }} onClick={onClose}>
      <div style={{
        maxWidth: 900, width: "100%", height: "85vh", background: "#1a1a1a",
        borderRadius: 12, overflow: "hidden", position: "relative",
      }} onClick={e => e.stopPropagation()}>
        <div style={{ position: "absolute", top: 12, left: 16, color: "rgba(255,255,255,0.4)", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase" }}>
          Book Preview
        </div>
        <button onClick={onClose} style={{
          position: "absolute", top: 10, right: 10, background: "rgba(255,255,255,0.15)",
          border: "none", borderRadius: 9999, width: 32, height: 32, cursor: "pointer",
          color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
          zIndex: 10, transition: "background 0.2s",
        }}>
          <Icon.X />
        </button>
        <iframe src={url} style={{ width: "110%", height: "110%", border: "none", marginTop: -20, marginLeft: -5 }} title="Book Preview" />
      </div>
    </div>
  );
}

function BookCard({ product, onAddToCart, onBuyNow, onPreview }) {
  const [qty, setQty] = useState(1);
  const volNum = product.id <= 100 ? product.id : product.id - 100;
  const label = product.type === "usb" ? `USB Series ${volNum}` : `Volume ${volNum}`;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <img src={product.image} alt={product.title} className="book-card-img"
        onClick={() => onBuyNow(product, true)} />
      <p style={{ fontSize: 13, fontWeight: 500, cursor: "pointer", lineHeight: 1.4 }}
        onClick={() => onBuyNow(product, true)}>
        {product.type === "usb" ? label : product.title.replace("Stories Told By Reb Kalman Krohn ", "")}
      </p>
      <p style={{ fontSize: 14, fontWeight: 600, color: C.gold, fontFamily: "'Cormorant Garamond', serif" }}>
        ${product.price.toFixed(2)}
      </p>
      {product.flipUrl && (
        <button className="btn-outline" onClick={() => onPreview(product.flipUrl)}
          style={{ fontSize: 12, padding: "6px 14px", justifyContent: "center" }}>
          <Icon.Book /> Preview the Book!
        </button>
      )}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 12, color: C.muted }}>Qty</span>
        <QtySelector qty={qty} onChange={setQty} />
      </div>
      <button className="btn-outline" onClick={() => onAddToCart(product, qty)}
        style={{ justifyContent: "center", fontSize: 12, padding: "8px" }}>
        <Icon.Cart /> Add to Cart
      </button>
      <button className="btn-gold" onClick={() => { onAddToCart(product, qty); onBuyNow(product, false); }}
        style={{ justifyContent: "center", fontSize: 12, padding: "8px" }}>
        Buy Now
      </button>
    </div>
  );
}

function ComingSoonCard({ product, onPreview }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ position: "relative" }}>
        <img src={product.image} alt={product.title} style={{ width: "100%", aspectRatio: "3/4", objectFit: "cover", borderRadius: 10, boxShadow: "0 4px 16px rgba(0,0,0,0.12)" }} />
      </div>
      <p style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.4 }}>{product.title}</p>
      <button className="btn-outline" onClick={() => onPreview(product.flipRoute)}
        style={{ fontSize: 12, padding: "6px 14px", justifyContent: "center", borderColor: C.gold, color: C.gold }}>
        Preview
      </button>
      <div className="pill-badge" style={{ justifyContent: "center" }}>Coming Soon!</div>
    </div>
  );
}

// ─── PAGES ────────────────────────────────────────────────────────────────────

function CheckoutPage({ cart, onBack, onSuccess }) {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", address: "", city: "", state: "", zip: "" });
  const [promo, setPromo] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const US_STATES = ["AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY"];

  const complete = form.firstName && form.lastName && form.phone && form.address && form.city && form.state && form.zip;
  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const discount = promo ? subtotal * (promo.discount_percent / 100) : 0;
  const total = subtotal - discount;

  const submit = async () => {
    if (!complete) return;
    if (window.self !== window.top) {
      alert("Please use the published app to complete checkout.");
      return;
    }
    setSubmitting(true);

    const orderNumber = "ORD-" + Math.random().toString(36).substring(2, 11).toUpperCase();
    const subtotalAmt = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    const discountAmt = promo ? subtotalAmt * (promo.discount_percent / 100) : 0;

    try {
      await fetch("/api/send-order-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          form,
          cart,
          orderNumber,
          discount: discountAmt,
          total: subtotalAmt - discountAmt,
          promo: promo?.code || null,
        }),
      });
    } catch (err) {
      console.error("Email notification failed:", err);
    }

    setSubmitting(false);
    onSuccess();
  };

  const Field = ({ label, children, style }) => (
    <div style={style}>
      <label style={{ display: "block", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: C.muted, marginBottom: 4, fontWeight: 600 }}>{label}</label>
      {children}
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: C.parchment, paddingTop: 60 }}>
      {/* Top bar */}
      <div style={{ height: 60, display: "flex", alignItems: "center", padding: "0 24px", borderBottom: `1px solid ${C.linen}`, background: C.parchment, position: "fixed", top: 0, left: 0, right: 0, zIndex: 100 }}>
        <button className="btn-ghost" onClick={onBack}><Icon.Arrow /> Back to Store</button>
        <span className="font-display" style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", fontSize: 22, fontWeight: 300 }}>Checkout</span>
        <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 4, color: C.muted, fontSize: 12 }}>
          <Icon.Lock /> Secure
        </span>
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "24px 16px", display: "flex", gap: 24, flexWrap: "wrap" }}>
        {/* Left — form */}
        <div style={{ flex: "2 1 400px" }}>
          <div className="card" style={{ padding: 28 }}>
            <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 20 }}>Shipping Information</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <Field label="First Name"><input value={form.firstName} onChange={e => setForm({ ...form, firstName: e.target.value })} /></Field>
              <Field label="Last Name"><input value={form.lastName} onChange={e => setForm({ ...form, lastName: e.target.value })} /></Field>
              <Field label="Email (Optional)"><input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></Field>
              <Field label="Phone"><input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></Field>
              <Field label="Address" style={{ gridColumn: "1/-1" }}><input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} /></Field>
              <Field label="City"><input value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} /></Field>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                <Field label="State">
                  <select value={form.state} onChange={e => setForm({ ...form, state: e.target.value })}>
                    <option value="">—</option>
                    {US_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </Field>
                <Field label="Zip"><input value={form.zip} onChange={e => setForm({ ...form, zip: e.target.value })} /></Field>
              </div>
            </div>
            <div style={{ marginTop: 24, borderTop: `1px solid ${C.linen}`, paddingTop: 20, display: "flex", alignItems: "center", gap: 10, color: C.muted2, fontSize: 13 }}>
              <span style={{ color: C.gold }}><Icon.Card /></span>
              You'll enter your payment details securely on the next step via Stripe.
            </div>
          </div>
        </div>

        {/* Right — summary */}
        <div style={{ flex: "1 1 280px" }}>
          <div className="card" style={{ padding: 24, position: "sticky", top: 80 }}>
            <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>Order Summary</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 16 }}>
              {cart.map(item => (
                <div key={item.id} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <img src={item.image} style={{ width: 48, borderRadius: 6 }} alt={item.title} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 12, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.title}</p>
                    <p style={{ fontSize: 11, color: C.muted }}>Qty: {item.quantity}</p>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div style={{ borderTop: `1px solid ${C.linen}`, paddingTop: 14, marginBottom: 14 }}>
              <PromoInput applied={promo} onApply={setPromo} onRemove={() => setPromo(null)} />
            </div>
            {promo && (
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: C.gold, marginBottom: 6 }}>
                <span>Discount</span><span>−${discount.toFixed(2)}</span>
              </div>
            )}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <span className="font-display" style={{ fontSize: 20, fontWeight: 400 }}>Total</span>
              <span className="font-display" style={{ fontSize: 26, fontWeight: 500 }}>${total.toFixed(2)}</span>
            </div>
            <button className="btn-gold" onClick={submit} disabled={!complete || submitting}
              style={{ width: "100%", justifyContent: "center", padding: 14, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              {submitting ? "Processing..." : "Place Order"}
            </button>
            <p style={{ textAlign: "center", fontSize: 11, color: C.muted, marginTop: 10 }}>🔒 Secure checkout</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function OrderSuccessPage({ onContinue }) {
  return (
    <div style={{ minHeight: "100vh", background: C.parchment, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div className="card" style={{ maxWidth: 440, width: "100%", padding: 48, textAlign: "center" }}>
        <Icon.Check />
        <h1 className="font-display" style={{ fontSize: 36, fontWeight: 300, margin: "16px 0 8px" }}>Order Confirmed!</h1>
        <p style={{ color: C.muted2, lineHeight: 1.6, marginBottom: 28 }}>
          Thank you for your order. You'll receive a confirmation email shortly with your order details.
        </p>
        <button onClick={onContinue} style={{ background: C.ink, color: "#fff", border: "none", borderRadius: 12, padding: "12px 28px", cursor: "pointer", fontSize: 14 }}>
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

function ProductDetailPage({ product, onBack, onAddToCart, onCheckout }) {
  const [qty, setQty] = useState(1);
  const [flipOpen, setFlipOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const volNum = product.id <= 100 ? product.id : product.id - 100;
  const label = product.type === "usb" ? `USB Series ${volNum}` : `Volume ${volNum}`;
  const images = product.images || [product.image];

  return (
    <div style={{ minHeight: "100vh", background: C.parchment }}>
      <div style={{ height: 60, display: "flex", alignItems: "center", padding: "0 24px", borderBottom: `1px solid ${C.linen}`, background: C.parchment, position: "sticky", top: 0, zIndex: 100 }}>
        <button className="btn-ghost" onClick={onBack}><Icon.Arrow /> Back to Collection</button>
      </div>

      <div style={{ maxWidth: 800, margin: "0 auto", padding: "32px 16px 64px" }}>
        <div style={{ display: "flex", gap: 40, flexWrap: "wrap" }}>
          {/* Left */}
          <div style={{ flex: "1 1 240px", maxWidth: 300 }}>
            {/* Always show front as the main large image */}
            <img src={images[0]} alt={product.title} style={{ width: "100%", borderRadius: 12, boxShadow: "0 8px 32px rgba(0,0,0,0.14)" }} />
            {/* For USB: show tiny front + back thumbnails below */}
            {product.type === "usb" && images.length > 1 && (
              <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                {images.map((img, i) => (
                  <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
                    <img src={img}
                      style={{ width: 42, height: 42, objectFit: "cover", borderRadius: 5,
                        border: `1.5px solid ${C.linen}`, boxShadow: "0 1px 4px rgba(0,0,0,0.1)" }} />
                    <span style={{ fontSize: 9, color: C.muted, letterSpacing: "0.04em", textTransform: "uppercase" }}>
                      {i === 0 ? "Front" : "Back"}
                    </span>
                  </div>
                ))}
              </div>
            )}
            {product.flipUrl && (
              <button className="btn-outline" onClick={() => setFlipOpen(true)} style={{ width: "100%", justifyContent: "center", marginTop: 14 }}>
                <Icon.Book /> Preview the Book!
              </button>
            )}
          </div>

          {/* Right */}
          <div style={{ flex: "1 1 280px" }}>
            <div className="pill-badge" style={{ marginBottom: 12 }}>{label}</div>
            <h1 className="font-display" style={{ fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 300, lineHeight: 1.2, marginBottom: 12 }}>
              {product.title}
            </h1>
            <p style={{ color: C.muted2, fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>{product.description}</p>
            <p className="font-display" style={{ fontSize: 28, fontWeight: 600, color: C.ink, marginBottom: 20 }}>${product.price.toFixed(2)}</p>

            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <span style={{ fontSize: 14, fontWeight: 500 }}>Quantity</span>
              <QtySelector qty={qty} onChange={setQty} />
            </div>

            <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
              <button className="btn-outline" onClick={() => onAddToCart(product, qty)} style={{ flex: 1, justifyContent: "center" }}>
                <Icon.Cart /> Add to Cart
              </button>
              <button className="btn-gold" onClick={() => { onAddToCart(product, qty); onCheckout(); }} style={{ flex: 1, justifyContent: "center" }}>
                Buy Now
              </button>
            </div>

            <div style={{ padding: "14px 0", borderTop: `1px solid ${C.linen}` }}>
              <p style={{ fontSize: 12, color: C.muted, marginBottom: 4 }}>Arrives in under 7 business days</p>
              <p style={{ fontSize: 12, color: C.muted2 }}>Available Immediately At Your Local Judaica Store</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ borderTop: `1px solid ${C.linen}`, padding: "24px 16px", textAlign: "center" }}>
        <p className="font-display" style={{ fontSize: 18, fontWeight: 300, marginBottom: 12 }}>Stories Told By Reb Kalman Krohn</p>
        <button className="btn-outline" onClick={() => setContactOpen(true)}
          style={{ borderColor: "#C5BDB0", color: C.muted2, fontSize: 12, padding: "8px 20px" }}>
          Contact
        </button>
      </div>

      {flipOpen && <FlipbookModal url={product.flipUrl} onClose={() => setFlipOpen(false)} />}
      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [cart, setCart] = useState(loadCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [flipUrl, setFlipUrl] = useState(null);
  const [page, setPage] = useState("home"); // home | detail | checkout | success
  const [selectedProduct, setSelectedProduct] = useState(null);

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  const addToCart = (product, qty) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      let updated;
      if (existing) {
        updated = prev.map(i => i.id === product.id ? { ...i, quantity: i.quantity + qty } : i);
      } else {
        updated = [...prev, { ...product, quantity: qty }];
      }
      saveCart(updated);
      return updated;
    });
    setCartOpen(true);
  };

  const goCheckout = () => { setCartOpen(false); setPage("checkout"); };
  const goDetail = (product) => { setSelectedProduct(product); setPage("detail"); };

  if (page === "checkout") {
    return (
      <>
        <FontLink />
        <CheckoutPage cart={cart} onBack={() => setPage("home")} onSuccess={() => { setCart([]); saveCart([]); setPage("success"); }} />
      </>
    );
  }

  if (page === "success") {
    return (
      <>
        <FontLink />
        <OrderSuccessPage onContinue={() => setPage("home")} />
      </>
    );
  }

  if (page === "detail" && selectedProduct) {
    return (
      <>
        <FontLink />
        <ProductDetailPage
          product={selectedProduct}
          onBack={() => setPage("home")}
          onAddToCart={addToCart}
          onCheckout={goCheckout}
        />
        {cartOpen && (
          <CartDrawer cart={cart} setCart={setCart} onClose={() => setCartOpen(false)} onCheckout={goCheckout} />
        )}
      </>
    );
  }

  // ── HOME ──────────────────────────────────────────────────────────────────
  return (
    <>
      <FontLink />

      {/* Navbar */}
      <nav className="nav-fixed">
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ color: C.gold }}><Icon.Book /></span>
          <span style={{ fontWeight: 500, fontSize: 15 }}>Reb Kalman Krohn</span>
        </div>
        <button className="btn-outline" onClick={() => setCartOpen(true)}
          style={{ position: "relative", padding: "8px 16px" }}>
          <Icon.Cart /> Cart
          {cartCount > 0 && (
            <span style={{
              position: "absolute", top: -4, right: -4, background: C.gold, color: "#fff",
              borderRadius: "9999px", width: 18, height: 18, fontSize: 10, fontWeight: 700,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>{cartCount}</span>
          )}
        </button>
      </nav>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 16px 40px" }}>
        {/* Hero */}
        <div style={{ textAlign: "center", paddingTop: 80, paddingBottom: 16 }}>
          <img
            src="https://media.base44.com/images/public/69fff6d73528037ceadf3279/0b06670fe_Nobody.jpg"
            alt="Reb Kalman Krohn"
            style={{ maxWidth: 320, width: "100%", borderRadius: 12, boxShadow: "0 8px 32px rgba(0,0,0,0.1)" }}
            onError={e => { e.target.style.display = "none"; }}
          />
          <div style={{ marginTop: 20 }}>
            <p className="section-label">The Complete Collection</p>
            <div className="gold-line" />
          </div>
        </div>

        {/* Books grid */}
        <div style={{ paddingBottom: 12 }}>
          <h2 className="font-display" style={{ fontSize: 32, fontWeight: 300, marginBottom: 24, textAlign: "center" }}>
            Story Books
          </h2>
          <div className="grid-books" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {BOOKS.map(book =>
              book.comingSoon ? (
                <ComingSoonCard key={book.id} product={book}
                  onPreview={(route) => { alert("Flipbook preview — " + route); }} />
              ) : (
                <BookCard key={book.id} product={book}
                  onAddToCart={addToCart}
                  onBuyNow={(p, detail) => detail ? goDetail(p) : goCheckout()}
                  onPreview={setFlipUrl} />
              )
            )}
          </div>
        </div>

        {/* USB Section */}
        <div style={{ borderTop: `1px solid ${C.linen}`, marginTop: 48, paddingTop: 40 }}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <p className="section-label">USB Audio Series</p>
            <h2 className="font-display" style={{ fontSize: 32, fontWeight: 300, marginTop: 6 }}>USB Story Collections</h2>
          </div>
          <div className="grid-usb" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16 }}>
            {USB_SERIES.map(usb => (
              <BookCard key={usb.id} product={usb}
                onAddToCart={addToCart}
                onBuyNow={(p, detail) => detail ? goDetail(p) : goCheckout()}
                onPreview={setFlipUrl} />
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ borderTop: `1px solid ${C.linen}`, padding: "28px 16px", textAlign: "center" }}>
        <button className="btn-outline" onClick={() => setContactOpen(true)}
          style={{ borderColor: "#C5BDB0", color: C.muted2, fontSize: 13 }}>
          Contact Us
        </button>
        <p style={{ marginTop: 12, fontSize: 12, color: C.muted }}>
          © {new Date().getFullYear()} Stories Told By Reb Kalman Krohn. All rights reserved.
        </p>
      </footer>

      {/* Overlays */}
      {cartOpen && (
        <CartDrawer cart={cart} setCart={setCart} onClose={() => setCartOpen(false)} onCheckout={goCheckout} />
      )}
      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
      {flipUrl && <FlipbookModal url={flipUrl} onClose={() => setFlipUrl(null)} />}
    </>
  );
}
