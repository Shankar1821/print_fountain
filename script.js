// ==========================================================================
// PRINT FOUNTAIN - E-COMMERCE & WEBSITE INTERACTION SCRIPT
// ==========================================================================

// Shop WhatsApp number (India format: country code + number, no +, spaces or dashes)
const SHOP_WHATSAPP_NUMBER = "7760089778";

// --------------------------------------------------------------------------
// Navigation & Mobile Menu
// --------------------------------------------------------------------------
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// --------------------------------------------------------------------------
// PRODUCTS CATALOG DATA
// --------------------------------------------------------------------------
const PRODUCTS = [
  // 1. ID Cards & Badges
  {
    id: "id-card-pvc",
    name: "Smart PVC RFID Employee ID Card",
    category: "id-cards",
    categoryName: "ID Cards & Badges",
    price: 129,
    strikePrice: 199,
    badge: "Essential",
    badgeClass: "badge-bestseller",
    discount: "35% OFF",
    rating: 4.9,
    reviews: 240,
    minOrder: "Min: 1 pc",
    tags: ["RFID / QR Code", "Glossy 760 Micron PVC", "Dual-Sided HD Print"],
    description: "Ultra-durable CR80 credit card sized PVC identity card. Waterproof and fade-proof with optional barcode, magnetic stripe, or RFID smart chip encoding.",
    mockupType: "id-card",
    emoji: "🪪",
    colors: [
      { name: "Glossy White Base", hex: "#ffffff" },
      { name: "Matte Black Card", hex: "#1c1c1f" },
      { name: "Metallic Gold Accent", hex: "#d4af37" }
    ],
    hasSizes: false,
    customPlaceholder: "e.g., Company/School Name + Employee Details"
  },
  {
    id: "id-lanyard-combo",
    name: "Custom Printed Satin Lanyard & Card Holder",
    category: "id-cards",
    categoryName: "ID Cards & Badges",
    price: 169,
    strikePrice: 269,
    badge: "Bestseller",
    badgeClass: "badge-hot",
    discount: "37% OFF",
    rating: 4.9,
    reviews: 185,
    minOrder: "Min: 5 pcs",
    tags: ["20mm Smooth Satin", "Rigid Transparent Holder", "Sturdy Metal Hook"],
    description: "Full-color continuous heat-transfer logo lanyard ribbon paired with a durable acrylic badge holder. Perfect for offices, colleges, exhibitions, and summits.",
    mockupType: "lanyard-combo",
    emoji: "🪪",
    colors: [
      { name: "Royal Navy Blue", hex: "#0b2545" },
      { name: "Brand Coral Pink", hex: "#f15d83" },
      { name: "Executive Jet Black", hex: "#1e1e24" },
      { name: "Forest Green", hex: "#1b4332" }
    ],
    hasSizes: false,
    customPlaceholder: "e.g., Logo & Brand text on lanyard"
  },
  {
    id: "id-magnetic-badge",
    name: "Premium Metallic Magnetic Name Badge",
    category: "id-cards",
    categoryName: "ID Cards & Badges",
    price: 99,
    strikePrice: 159,
    badge: "Popular",
    badgeClass: "badge-popular",
    discount: "38% OFF",
    rating: 4.8,
    reviews: 92,
    minOrder: "Min: 1 pc",
    tags: ["Strong Magnetic Backing", "No Clothes Pin Holes", "Brushed Metal Finish"],
    description: "Sleek metallic name tag with ultra-strong neodymium magnetic clasp that fastens securely without piercing your shirt or blazer fabric.",
    mockupType: "magnetic-badge",
    emoji: "🏷️",
    colors: [
      { name: "Brushed Silver", hex: "#d1d5db" },
      { name: "Champagne Gold", hex: "#e5c07b" },
      { name: "Matte Midnight Black", hex: "#18181b" }
    ],
    hasSizes: false,
    customPlaceholder: "e.g., 'Dr. A. K. Sharma - Chief Surgeon'"
  },

  // 2. Photo Printing
  {
    id: "canvas-photo-frame",
    name: "Gallery Stretched Canvas Photo Frame",
    category: "photo-printing",
    categoryName: "Photo Printing",
    price: 499,
    strikePrice: 799,
    badge: "Top Pick",
    badgeClass: "badge-hot",
    discount: "38% OFF",
    rating: 4.9,
    reviews: 168,
    minOrder: "Min: 1 pc",
    tags: ["380 GSM Cotton Canvas", "Pine Wood Stretcher", "100-Year UV Inks"],
    description: "Turn personal photos, wedding pictures, or digital art into museum-quality wrapped canvas wall art. Ready to hang with wall mounting hardware included.",
    mockupType: "canvas-frame",
    emoji: "🖼️",
    colors: [
      { name: "Natural Matte Finish", hex: "#eae6dc" },
      { name: "Glossy Lustre Finish", hex: "#ffffff" }
    ],
    hasSizes: true,
    sizes: ["8x12\"", "12x18\"", "18x24\"", "24x36\""],
    customPlaceholder: "e.g., Family Vacation Portrait or Wedding photo"
  },
  {
    id: "acrylic-standee",
    name: "Crystal Acrylic Photo Desktop Standee",
    category: "photo-printing",
    categoryName: "Photo Printing",
    price: 349,
    strikePrice: 599,
    badge: "Gift Favorite",
    badgeClass: "badge-hot",
    discount: "42% OFF",
    rating: 4.9,
    reviews: 135,
    minOrder: "Min: 1 pc",
    tags: ["5mm Crystal Acrylic", "Wooden Base", "Vivid UV Print"],
    description: "Turn cherished moments, portraits, or couple photos into a luminous glass-like acrylic frame with natural solid wooden display dock.",
    mockupType: "acrylic",
    emoji: "🖼️",
    colors: [
      { name: "Natural Warm Wood Base", hex: "#9d784a" },
      { name: "Dark Walnut Base", hex: "#4a3525" },
      { name: "Warm LED Glow Base", hex: "#d89643" }
    ],
    hasSizes: false,
    customPlaceholder: "e.g., Photo + Text: 'Forever Together 2026'"
  },
  {
    id: "retro-photo-prints",
    name: "Set of 24 Retro Photo Prints & Warm Fairy Lights",
    category: "photo-printing",
    categoryName: "Photo Printing",
    price: 249,
    strikePrice: 399,
    badge: "Trending",
    badgeClass: "badge-popular",
    discount: "37% OFF",
    rating: 4.8,
    reviews: 114,
    minOrder: "Min: 1 set",
    tags: ["350 GSM Velvet Matte", "24 Wooden Mini Pegs", "10ft Copper Fairy Light"],
    description: "Aesthetic Polaroid-style square photo prints. Includes fairy lights and wooden pins to create an instant nostalgic photo wall in your room or office.",
    mockupType: "retro-prints",
    emoji: "📸",
    colors: [
      { name: "Classic Polaroid White", hex: "#ffffff" },
      { name: "Vintage Cream", hex: "#fcf8eb" },
      { name: "Midnight Black Border", hex: "#1c1c1f" }
    ],
    hasSizes: false,
    customPlaceholder: "e.g., 24 favorite camera roll photos"
  },
  {
    id: "table-photo-calendar",
    name: "Personalized 12-Month Desk Photo Calendar",
    category: "photo-printing",
    categoryName: "Photo Printing",
    price: 299,
    strikePrice: 449,
    badge: "New",
    badgeClass: "badge-bestseller",
    discount: "33% OFF",
    rating: 4.9,
    reviews: 88,
    minOrder: "Min: 1 pc",
    tags: ["12 Custom Photos", "Gold Wire-O Spiral", "300 GSM Heavy Card"],
    description: "A new favorite memory for each month of the year. Compact easel tent stand perfect for your work desk, home study, or gifting to loved ones.",
    mockupType: "photo-calendar",
    emoji: "📅",
    colors: [
      { name: "Minimalist Modern", hex: "#ffffff" },
      { name: "Warm Pastel", hex: "#fdf2f4" },
      { name: "Navy Corporate", hex: "#0b2545" }
    ],
    hasSizes: false,
    customPlaceholder: "e.g., 12 family or couple photos for months Jan-Dec"
  },

  // 3. Customized Gifts
  {
    id: "magic-photo-cushion",
    name: "Magic Reversible Sequin Photo Cushion",
    category: "custom-gifts",
    categoryName: "Customized Gifts",
    price: 399,
    strikePrice: 649,
    badge: "Bestseller",
    badgeClass: "badge-hot",
    discount: "38% OFF",
    rating: 4.9,
    reviews: 172,
    minOrder: "Min: 1 pc",
    tags: ["Reversible Sequins", "Swipe to Reveal Photo", "Filler Pillow Included"],
    description: "Shimmering two-tone sequin pillow cover. Swipe your fingers one way to reveal your custom photo or love message, swipe back to hide it!",
    mockupType: "magic-cushion",
    emoji: "✨",
    colors: [
      { name: "Ruby Red & Silver", hex: "#c0392b" },
      { name: "Royal Gold & Black", hex: "#d4af37" },
      { name: "Rose Pink & Silver", hex: "#f15d83" },
      { name: "Ocean Blue & Silver", hex: "#2980b9" }
    ],
    hasSizes: false,
    customPlaceholder: "e.g., Anniversary couple photo or birthday message"
  },
  {
    id: "custom-led-lamp",
    name: "Custom 3D Acrylic Photo Illusion Lamp",
    category: "custom-gifts",
    categoryName: "Customized Gifts",
    price: 449,
    strikePrice: 749,
    badge: "Loved",
    badgeClass: "badge-popular",
    discount: "40% OFF",
    rating: 4.9,
    reviews: 146,
    minOrder: "Min: 1 pc",
    tags: ["Warm 3D LED Glow", "Custom Laser Engraved", "Solid Wooden USB Base"],
    description: "Personalized line illustration or photo engraved on transparent optical acrylic. Emits a cozy ambient warm glow, making it a timeless keepsake gift.",
    mockupType: "led-lamp",
    emoji: "💡",
    colors: [
      { name: "Warm Yellow Amber", hex: "#ffb703" },
      { name: "Soft White Glow", hex: "#f8f9fa" },
      { name: "Multi-Color RGB", hex: "#a855f7" }
    ],
    hasSizes: false,
    customPlaceholder: "e.g., Couple photo + Date 'Est. 14.02.2024'"
  },
  {
    id: "magic-mug",
    name: "Magic Color-Changing Ceramic Mug",
    category: "custom-gifts",
    categoryName: "Customized Gifts",
    price: 299,
    strikePrice: 449,
    badge: "Trending",
    badgeClass: "badge-hot",
    discount: "33% OFF",
    rating: 4.8,
    reviews: 98,
    minOrder: "Min: 1 pc",
    tags: ["Heat Sensitive", "325ml Ceramic", "Full-Wrap HD Print"],
    description: "Appears solid matte black when cool. Pour any hot beverage and watch your secret photo, message, or artwork magically reveal!",
    mockupType: "mug",
    emoji: "☕",
    colors: [
      { name: "Matte Magic Black", hex: "#1c1c1f" },
      { name: "Glossy Red Reveal", hex: "#8c1d2e" },
      { name: "Midnight Blue", hex: "#162544" }
    ],
    hasSizes: false,
    customPlaceholder: "e.g., Happy Birthday Dad photo + message"
  },
  {
    id: "canvas-tote",
    name: "Eco Heavyweight Canvas Tote Bag",
    category: "custom-gifts",
    categoryName: "Customized Gifts",
    price: 229,
    strikePrice: 349,
    badge: "Eco Friendly",
    badgeClass: "badge-eco",
    discount: "34% OFF",
    rating: 4.8,
    reviews: 73,
    minOrder: "Min: 1 pc",
    tags: ["100% Cotton 350 GSM", "Reinforced Handles", "Color Direct Print"],
    description: "Stylish, sustainable everyday tote bag. Print aesthetic illustrations, quirky typography, brand mottos, or custom personal artwork.",
    mockupType: "tote-bag",
    emoji: "👜",
    colors: [
      { name: "Natural Beige", hex: "#f4ede1" },
      { name: "Midnight Black", hex: "#1f1f23" },
      { name: "Sage Olive", hex: "#5b6d5b" }
    ],
    hasSizes: false,
    customPlaceholder: "e.g., Quote: 'Books & Coffee' with flower doodle"
  },
  {
    id: "custom-keychain",
    name: "Laser Engraved Solid Wood & Steel Keychain",
    category: "custom-gifts",
    categoryName: "Customized Gifts",
    price: 149,
    strikePrice: 249,
    badge: "Hot Deal",
    badgeClass: "badge-bestseller",
    discount: "40% OFF",
    rating: 4.8,
    reviews: 104,
    minOrder: "Min: 1 pc",
    tags: ["Natural Beech Wood", "Laser Engraved Both Sides", "Stainless Steel Ring"],
    description: "Pocket-sized engraved wooden keyring. Add your vehicle number, couple initials, calendar date, or scannable Spotify music code.",
    mockupType: "keychain",
    emoji: "🔑",
    colors: [
      { name: "Natural Beech Wood", hex: "#c29b68" },
      { name: "Dark Walnut Wood", hex: "#5c3d28" },
      { name: "Matte Black Metal", hex: "#1c1c1f" }
    ],
    hasSizes: false,
    customPlaceholder: "e.g., Name 'Rahul' + Car Number 'KA 01 AB 1234'"
  },

  // 4. Custom Pens & Files
  {
    id: "metal-pen-set",
    name: "Custom Laser-Engraved Metal Pen Set",
    category: "pens-files",
    categoryName: "Custom Pens & Files",
    price: 249,
    strikePrice: 399,
    badge: "Popular",
    badgeClass: "badge-popular",
    discount: "37% OFF",
    rating: 4.8,
    reviews: 86,
    minOrder: "Min: 1 pc",
    tags: ["German Rollerball Ink", "Golden Accents", "Velvet Gift Case"],
    description: "Heavyweight brass rollerball pen that glides effortlessly. Permanent laser engraving ensures the recipient's name or logo never fades.",
    mockupType: "pen-set",
    emoji: "🖊️",
    colors: [
      { name: "Glossy Black & Gold", hex: "#1c1b1f" },
      { name: "Matte Navy & Chrome", hex: "#0b2545" },
      { name: "Burgundy Wine", hex: "#54162b" }
    ],
    hasSizes: false,
    customPlaceholder: "e.g., Name to engrave: 'Adv. Rajesh Verma'"
  },
  {
    id: "executive-office-file",
    name: "Executive Hardbound Document & Certificate File",
    category: "pens-files",
    categoryName: "Custom Pens & Files",
    price: 279,
    strikePrice: 449,
    badge: "Office Pick",
    badgeClass: "badge-bestseller",
    discount: "38% OFF",
    rating: 4.9,
    reviews: 112,
    minOrder: "Min: 1 pc",
    tags: ["20 Clear Inner Leaves", "Gold/Silver Foil Logo", "Water-Resistant Hardcover"],
    description: "Deluxe A4 document folder designed for certificates, resumes, corporate legal agreements, and project presentations. Foil embossed with your brand emblem.",
    mockupType: "office-file",
    emoji: "📁",
    colors: [
      { name: "Corporate Navy Blue", hex: "#0b2545" },
      { name: "Executive Jet Black", hex: "#1e1e24" },
      { name: "Rich Maroon", hex: "#5b1924" }
    ],
    hasSizes: false,
    customPlaceholder: "e.g., Gold Foil: 'Apex Technologies - Documents'"
  },
  {
    id: "custom-diary",
    name: "Hardbound Leatherette Personalized Diary & Pen Loop",
    category: "pens-files",
    categoryName: "Custom Pens & Files",
    price: 199,
    strikePrice: 329,
    badge: "Essential",
    badgeClass: "badge-bestseller",
    discount: "40% OFF",
    rating: 4.8,
    reviews: 89,
    minOrder: "Min: 1 pc",
    tags: ["192 Ruled Pages 80 GSM", "Magnetic Lock & Pen Loop", "Debossed Foil Name"],
    description: "Executive A5 planner notebook featuring feather-smooth pages, ribbon bookmark, inner storage pocket, and your custom gold/silver embossed name.",
    mockupType: "notebook",
    emoji: "📓",
    colors: [
      { name: "Midnight Navy", hex: "#0b2545" },
      { name: "Vintage Tan Brown", hex: "#7d542c" },
      { name: "Charcoal Black", hex: "#222226" },
      { name: "Teal Turquoise", hex: "#1b626d" }
    ],
    hasSizes: false,
    customPlaceholder: "e.g., Gold Foil Name: 'Vikram Joshi'"
  },
  {
    id: "conference-folder",
    name: "Executive Zippered Conference Padfolio Folder",
    category: "pens-files",
    categoryName: "Custom Pens & Files",
    price: 349,
    strikePrice: 549,
    badge: "Corporate Pick",
    badgeClass: "badge-popular",
    discount: "36% OFF",
    rating: 4.9,
    reviews: 67,
    minOrder: "Min: 1 pc",
    tags: ["A4 Legal Notepad Slot", "Business Card & Pen Holder", "Full Zip Enclosure"],
    description: "All-in-one business meeting portfolio. Holds your tablet, notepad, pen, business cards, and project papers neatly organized under durable leatherette.",
    mockupType: "padfolio",
    emoji: "💼",
    colors: [
      { name: "Executive Black", hex: "#1a1921" },
      { name: "Deep Navy Blue", hex: "#0b2545" },
      { name: "Coffee Brown", hex: "#4a3525" }
    ],
    hasSizes: false,
    customPlaceholder: "e.g., Company Name + Executive Initials"
  },

  // 5. Apparel, Drinkware & Corporate
  {
    id: "tshirt-cotton",
    name: "Custom Heavy Cotton T-Shirt",
    category: "apparel",
    categoryName: "Apparel & Fashion",
    price: 399,
    strikePrice: 599,
    badge: "Bestseller",
    badgeClass: "badge-bestseller",
    discount: "33% OFF",
    rating: 4.9,
    reviews: 142,
    minOrder: "Min: 1 pc",
    tags: ["100% Combed Cotton", "DTF / Screen Print", "Sizes S-3XL"],
    description: "Ultra-comfortable 180 GSM cotton t-shirt with vivid, wash-resistant direct-to-film graphic printing. Ideal for events, team wear, or personal style.",
    mockupType: "tshirt",
    emoji: "👕",
    colors: [
      { name: "Midnight Black", hex: "#1e1e24" },
      { name: "Pure White", hex: "#ffffff" },
      { name: "Navy Blue", hex: "#0b2545" },
      { name: "Crimson Red", hex: "#7a1a24" }
    ],
    hasSizes: true,
    sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
    customPlaceholder: "e.g., Front logo: Tech Fest, Back name: Alex #07"
  },
  {
    id: "embroidered-cap",
    name: "Custom 3D Embroidered Baseball Cap",
    category: "apparel",
    categoryName: "Apparel & Fashion",
    price: 279,
    strikePrice: 429,
    badge: "Custom Fit",
    badgeClass: "badge-bestseller",
    discount: "35% OFF",
    rating: 4.7,
    reviews: 62,
    minOrder: "Min: 1 pc",
    tags: ["100% Cotton Twill", "Adjustable Brass Strap", "3D Puff Embroidery"],
    description: "Structured 6-panel unisex cap with curved visor and brass buckle closure. Custom embroidery on front crown and optional back text.",
    mockupType: "cap",
    emoji: "🧢",
    colors: [
      { name: "Classic Pitch Black", hex: "#1a1921" },
      { name: "Navy Blue", hex: "#0b2545" },
      { name: "Stone Khaki", hex: "#c4b59d" }
    ],
    hasSizes: false,
    customPlaceholder: "e.g., Front Initials: 'NYC' or Team Logo"
  },
  {
    id: "temp-bottle",
    name: "Smart LED Temperature Steel Bottle",
    category: "drinkware",
    categoryName: "Mugs & Drinkware",
    price: 499,
    strikePrice: 799,
    badge: "Hot Deal",
    badgeClass: "badge-hot",
    discount: "38% OFF",
    rating: 4.9,
    reviews: 115,
    minOrder: "Min: 1 pc",
    tags: ["Touch LED Display", "500ml Double Wall", "Laser Engraved"],
    description: "Premium stainless steel insulated vacuum flask. Touch the lid to see live beverage temperature. Laser-engraved with your name or corporate logo.",
    mockupType: "bottle",
    emoji: "🍶",
    colors: [
      { name: "Stealth Black", hex: "#1c1b22" },
      { name: "Metallic Blue", hex: "#1b3a6b" },
      { name: "Rose Gold", hex: "#b76e79" }
    ],
    hasSizes: false,
    customPlaceholder: "e.g., Laser engrave name: 'Dr. Priya Sharma'"
  },
  {
    id: "sports-sipper",
    name: "Gym Double-Wall Matte Sports Sipper",
    category: "drinkware",
    categoryName: "Mugs & Drinkware",
    price: 399,
    strikePrice: 599,
    badge: "Active",
    badgeClass: "badge-hot",
    discount: "33% OFF",
    rating: 4.8,
    reviews: 94,
    minOrder: "Min: 1 pc",
    tags: ["750ml Food Grade Steel", "Flip Straw Sip Cap", "Scratch-Proof Print"],
    description: "Ergonomic gym & sports bottle engineered for endurance. Leak-proof flip nozzle, easy carry handle, and bold permanent personalized graphic print.",
    mockupType: "sipper",
    emoji: "🥤",
    colors: [
      { name: "Electric Cyan", hex: "#0984e3" },
      { name: "Matte Black", hex: "#1e1e24" },
      { name: "Hot Coral", hex: "#ff7675" }
    ],
    hasSizes: false,
    customPlaceholder: "e.g., Name: 'Rohan Fitness' + Dumbbell icon"
  },
  {
    id: "corp-welcome-kit",
    name: "Executive Corporate Welcome Kit (4-in-1)",
    category: "corporate",
    categoryName: "Corporate Gifts",
    price: 1199,
    strikePrice: 1799,
    badge: "Corporate Pick",
    badgeClass: "badge-popular",
    discount: "33% OFF",
    rating: 5.0,
    reviews: 64,
    minOrder: "Min: 5 pcs",
    tags: ["Magnetic Box", "Diary + Pen + Flask + Keychain", "Brand Logo Included"],
    description: "Deluxe employee joining or client appreciation set. Includes premium leatherette notebook, temperature bottle, metal pen, and engraved keychain in custom box.",
    mockupType: "corporate-box",
    emoji: "💼",
    colors: [
      { name: "Executive Navy & Gold", hex: "#0b2545" },
      { name: "Matte Black & Chrome", hex: "#1f1f24" }
    ],
    hasSizes: false,
    customPlaceholder: "e.g., Company: 'Apex Global' + Employee Name"
  },
  {
    id: "sports-trophy",
    name: "Custom Metal Sports Trophy & Golden Plaque",
    category: "corporate",
    categoryName: "Corporate Gifts",
    price: 449,
    strikePrice: 699,
    badge: "Award",
    badgeClass: "badge-popular",
    discount: "36% OFF",
    rating: 4.9,
    reviews: 48,
    minOrder: "Min: 1 pc",
    tags: ["Golden Plated", "Engraved Brass Plate", "Heavy Marble Base"],
    description: "Prestigious award trophy for sports championships, employee star performance, academic honours, and tournament prizes.",
    mockupType: "trophy",
    emoji: "🏆",
    colors: [
      { name: "Gleaming Gold", hex: "#f5a623" },
      { name: "Brushed Silver", hex: "#adb5bd" }
    ],
    hasSizes: false,
    customPlaceholder: "e.g., 'Player of the Tournament - 2026'"
  }
];

// --------------------------------------------------------------------------
// HTML Product Card Generator
// --------------------------------------------------------------------------
function generateMockupHTML(product) {
  switch (product.mockupType) {
    case "id-card":
      return `
        <div class="prod-mockup mockup-id-card">
          <div class="id-lanyard"></div>
          <div class="id-avatar">👤</div>
          <div class="id-name-bar"></div>
          <div class="id-sub-bar"></div>
          <div class="id-chip"></div>
        </div>
      `;
    case "lanyard-combo":
      return `
        <div class="prod-mockup mockup-lanyard-combo">
          <div class="combo-lanyard-ribbon">PRINT FOUNTAIN</div>
          <div class="combo-card-holder">
            <div class="holder-chip"></div>
            <div class="holder-avatar">👤</div>
            <div class="holder-bar"></div>
          </div>
        </div>
      `;
    case "magnetic-badge":
      return `
        <div class="prod-mockup mockup-magnetic-badge">
          <div class="badge-metal-rim">
            <div class="badge-logo-mark">PF</div>
            <div class="badge-name-line">NAME / TITLE</div>
            <span class="badge-magnetic-tag">MAGNETIC</span>
          </div>
        </div>
      `;
    case "canvas-frame":
      return `
        <div class="prod-mockup mockup-canvas-frame">
          <div class="canvas-art">
            <span>🖼️</span>
            <small>HD CANVAS</small>
          </div>
        </div>
      `;
    case "acrylic":
      return `
        <div class="prod-mockup mockup-acrylic">
          <div class="acrylic-photo">📸</div>
          <div class="acrylic-base"></div>
        </div>
      `;
    case "retro-prints":
      return `
        <div class="prod-mockup mockup-retro-prints">
          <div class="retro-card retro-1"><span>📸</span><small>MEMORY</small></div>
          <div class="retro-card retro-2"><span>✨</span><small>SMILES</small></div>
          <div class="retro-pin">📌</div>
        </div>
      `;
    case "photo-calendar":
      return `
        <div class="prod-mockup mockup-photo-calendar">
          <div class="cal-wire"></div>
          <div class="cal-photo">🌄</div>
          <div class="cal-grid">
            <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span>
          </div>
        </div>
      `;
    case "magic-cushion":
      return `
        <div class="prod-mockup mockup-cushion">
          <div class="cushion-heart">
            <span>💖</span>
            <small>REVEAL</small>
          </div>
        </div>
      `;
    case "led-lamp":
      return `
        <div class="prod-mockup mockup-led-lamp">
          <div class="lamp-acrylic-plate">
            <span class="lamp-art">✦ 3D LOVE ✦</span>
          </div>
          <div class="lamp-glow-base"></div>
        </div>
      `;
    case "keychain":
      return `
        <div class="prod-mockup mockup-keychain">
          <div class="key-ring"></div>
          <div class="key-tag">
            <small>CUSTOM</small>
            <strong>NAME</strong>
          </div>
        </div>
      `;
    case "office-file":
      return `
        <div class="prod-mockup mockup-office-file">
          <div class="file-spine"></div>
          <div class="file-emblem">PF</div>
          <span class="file-title">CERTIFICATE FILE</span>
        </div>
      `;
    case "padfolio":
      return `
        <div class="prod-mockup mockup-padfolio">
          <div class="padfolio-pad">
            <div class="pad-line"></div>
            <div class="pad-line"></div>
          </div>
          <div class="padfolio-pen"></div>
        </div>
      `;
    case "pen-set":
      return `
        <div class="prod-mockup mockup-pen-set">
          <div class="pen-body"></div>
        </div>
      `;
    case "notebook":
      return `
        <div class="prod-mockup mockup-notebook">
          <div class="nb-title">2026 PLANNER</div>
        </div>
      `;
    case "tshirt":
      return `
        <div class="prod-mockup mockup-tshirt">
          <div class="tee-graphic">YOUR<br>PRINT</div>
        </div>
      `;
    case "cap":
      return `
        <div class="prod-mockup mockup-cap">
          <div class="cap-logo">YOUR LOGO</div>
        </div>
      `;
    case "mug":
      return `
        <div class="prod-mockup mockup-mug">
          <span>☕</span>
          <div class="magic-text">REVEAL</div>
        </div>
      `;
    case "bottle":
      return `
        <div class="prod-mockup mockup-bottle">
          <div class="bottle-cap">68°C</div>
          <div class="bottle-engrave">CUSTOM NAME</div>
        </div>
      `;
    case "sipper":
      return `
        <div class="prod-mockup mockup-sipper">
          <div class="sipper-cap"></div>
          <span style="font-size:10px; color:#fff; font-weight:800; writing-mode:vertical-rl; margin-top:16px;">GYM • ACTIVE</span>
        </div>
      `;
    case "corporate-box":
      return `
        <div class="prod-mockup mockup-corporate-box">
          <div class="box-ribbon"></div>
          <div class="box-label">EXECUTIVE SET</div>
        </div>
      `;
    case "trophy":
      return `<div class="prod-mockup mockup-trophy">🏆</div>`;
    case "tote-bag":
      return `
        <div class="prod-mockup mockup-tote-bag">
          <div class="tote-print">AESTHETIC<br>ART</div>
        </div>
      `;
    default:
      return `<div class="prod-mockup" style="font-size:55px;">${product.emoji}</div>`;
  }
}

function renderProductCard(product) {
  const stars = "★".repeat(Math.floor(product.rating));
  const tagSpans = product.tags.map(t => `<span class="ptag">${t}</span>`).join("");

  return `
    <article class="product-card" data-id="${product.id}" data-category="${product.category}">
      <div class="product-visual-wrap">
        <div class="product-badge-group">
          <span class="badge-pill ${product.badgeClass}">${product.badge}</span>
        </div>
        <span class="discount-pill">${product.discount}</span>
        ${generateMockupHTML(product)}
      </div>

      <div class="product-info">
        <div class="product-meta-row">
          <span class="prod-category">${product.categoryName}</span>
          <div class="prod-rating" title="${product.rating} stars out of 5">
            <span>${stars}</span>
            <small>${product.rating} (${product.reviews})</small>
          </div>
        </div>

        <h3 class="product-title">${product.name}</h3>
        <p class="product-desc">${product.description}</p>

        <div class="product-tags">${tagSpans}</div>

        <div class="product-price-row">
          <div class="price-box">
            <span class="current-price">₹${product.price}</span>
            <span class="strike-price">₹${product.strikePrice}</span>
          </div>
          <span class="min-order">${product.minOrder}</span>
        </div>

        <div class="product-actions">
          <button class="btn-customize" onclick="openProductCustomizer('${product.id}')">
            Customize & Order <span>🎨</span>
          </button>
          <button class="btn-quick-add" onclick="quickAddToCart('${product.id}')" aria-label="Add ${product.name} to cart">
            <span>+</span> 🛒
          </button>
        </div>
      </div>
    </article>
  `;
}

// --------------------------------------------------------------------------
// Filtering, Search, and Sorting Logic
// --------------------------------------------------------------------------
const productGrid = document.getElementById("productGrid");
const productSearch = document.getElementById("productSearch");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const productSort = document.getElementById("productSort");
const categoryFilters = document.getElementById("categoryFilters");
const productEmptyState = document.getElementById("productEmptyState");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");

let currentCategory = "all";
let currentSearchTerm = "";
let currentSort = "featured";

function getFilteredAndSortedProducts() {
  let list = [...PRODUCTS];

  // 1. Filter by category
  if (currentCategory !== "all") {
    list = list.filter(p => p.category === currentCategory);
  }

  // 2. Filter by search query
  if (currentSearchTerm.trim()) {
    const q = currentSearchTerm.toLowerCase();
    list = list.filter(p => {
      const matchName = p.name.toLowerCase().includes(q);
      const matchDesc = p.description.toLowerCase().includes(q);
      const matchCat = p.categoryName.toLowerCase().includes(q);
      const matchTags = p.tags.some(t => t.toLowerCase().includes(q));
      return matchName || matchDesc || matchCat || matchTags;
    });
  }

  // 3. Sort
  if (currentSort === "price-asc") {
    list.sort((a, b) => a.price - b.price);
  } else if (currentSort === "price-desc") {
    list.sort((a, b) => b.price - a.price);
  } else if (currentSort === "rating") {
    list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
  }

  return list;
}

function updateProductGrid() {
  if (!productGrid) return;

  const allCountEl = document.getElementById("allProductsCount");
  if (allCountEl) {
    allCountEl.textContent = `(${PRODUCTS.length})`;
  }

  const filtered = getFilteredAndSortedProducts();

  if (filtered.length === 0) {
    productGrid.innerHTML = "";
    if (productEmptyState) productEmptyState.style.display = "block";
  } else {
    if (productEmptyState) productEmptyState.style.display = "none";
    productGrid.innerHTML = filtered.map(renderProductCard).join("");
  }
}

// Category filter button click
if (categoryFilters) {
  categoryFilters.addEventListener("click", e => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    categoryFilters.querySelectorAll(".filter-btn").forEach(b => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });

    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    currentCategory = btn.dataset.category;
    updateProductGrid();
  });
}

// Search input handling
if (productSearch) {
  productSearch.addEventListener("input", e => {
    currentSearchTerm = e.target.value;
    if (clearSearchBtn) {
      clearSearchBtn.style.display = currentSearchTerm ? "flex" : "none";
    }
    updateProductGrid();
  });
}

if (clearSearchBtn) {
  clearSearchBtn.addEventListener("click", () => {
    if (productSearch) productSearch.value = "";
    currentSearchTerm = "";
    clearSearchBtn.style.display = "none";
    updateProductGrid();
  });
}

// Sorting select
if (productSort) {
  productSort.addEventListener("change", e => {
    currentSort = e.target.value;
    updateProductGrid();
  });
}

// Reset filters button in empty state
if (resetFiltersBtn) {
  resetFiltersBtn.addEventListener("click", () => {
    currentCategory = "all";
    currentSearchTerm = "";
    if (productSearch) productSearch.value = "";
    if (clearSearchBtn) clearSearchBtn.style.display = "none";

    if (categoryFilters) {
      categoryFilters.querySelectorAll(".filter-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.category === "all");
        b.setAttribute("aria-selected", String(b.dataset.category === "all"));
      });
    }

    updateProductGrid();
  });
}

// --------------------------------------------------------------------------
// SHOPPING CART STATE & PERSISTENCE
// --------------------------------------------------------------------------
const CART_STORAGE_KEY = "print_fountain_cart_v1";

let cart = [];
try {
  const saved = localStorage.getItem(CART_STORAGE_KEY);
  if (saved) cart = JSON.parse(saved);
} catch (err) {
  cart = [];
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (err) {}
  updateCartUI();
}

function calculateSubtotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function calculateTotalItems() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartUI() {
  const totalItems = calculateTotalItems();
  const subtotal = calculateSubtotal();

  // Badges update
  const cartCountEl = document.getElementById("cartCount");
  const floatingCountEl = document.getElementById("floatingCartCount");
  const cartItemsBadge = document.getElementById("cartItemsBadge");

  if (cartCountEl) {
    cartCountEl.textContent = totalItems;
    cartCountEl.classList.add("bump");
    setTimeout(() => cartCountEl.classList.remove("bump"), 300);
  }
  if (floatingCountEl) {
    floatingCountEl.textContent = totalItems;
  }
  if (cartItemsBadge) {
    cartItemsBadge.textContent = `${totalItems} ${totalItems === 1 ? "item" : "items"}`;
  }

  // Cart prices
  const cartSubtotalText = document.getElementById("cartSubtotalText");
  const cartTotalText = document.getElementById("cartTotalText");
  if (cartSubtotalText) cartSubtotalText.textContent = `₹${subtotal.toLocaleString("en-IN")}`;
  if (cartTotalText) cartTotalText.textContent = `₹${subtotal.toLocaleString("en-IN")}`;

  // Cart drawer body
  const cartBody = document.getElementById("cartBody");
  const cartFooter = document.getElementById("cartFooter");

  if (!cartBody) return;

  if (cart.length === 0) {
    cartBody.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛍️</div>
        <h4>Your cart is empty</h4>
        <p>Browse our catalog and personalize something special today!</p>
        <a class="button button-primary" href="#products" onclick="closeCartDrawer()">Start Shopping</a>
      </div>
    `;
    if (cartFooter) cartFooter.style.display = "none";
  } else {
    if (cartFooter) cartFooter.style.display = "block";
    cartBody.innerHTML = cart.map(renderCartItem).join("");
  }
}

function renderCartItem(item) {
  const optionsText = [
    item.color ? `Color: <strong>${item.color}</strong>` : "",
    item.size ? `Size: <strong>${item.size}</strong>` : "",
    item.customText ? `Custom: <em>"${item.customText}"</em>` : ""
  ].filter(Boolean).join(" • ");

  return `
    <div class="cart-item" data-cart-id="${item.cartId}">
      <div class="cart-item-thumb">
        <span>${item.emoji}</span>
      </div>
      <div class="cart-item-info">
        <h4 class="cart-item-title">${item.name}</h4>
        ${optionsText ? `<div class="cart-item-customization">${optionsText}</div>` : ""}
        <div class="cart-item-price">₹${item.price} × ${item.qty} = ₹${(item.price * item.qty).toLocaleString("en-IN")}</div>
      </div>
      <div class="cart-item-actions">
        <div class="cart-qty-stepper">
          <button class="qty-step-btn" onclick="modifyCartQty('${item.cartId}', -1)" aria-label="Decrease quantity">−</button>
          <span class="qty-display">${item.qty}</span>
          <button class="qty-step-btn" onclick="modifyCartQty('${item.cartId}', 1)" aria-label="Increase quantity">+</button>
        </div>
        <button class="cart-remove-btn" onclick="removeFromCart('${item.cartId}')">Remove</button>
      </div>
    </div>
  `;
}

function quickAddToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const defaultColor = product.colors && product.colors.length > 0 ? product.colors[0].name : null;
  const defaultSize = product.hasSizes ? product.sizes[1] || "M" : null;

  const cartId = `${product.id}_${defaultColor || ""}_${defaultSize || ""}_default`;

  const existing = cart.find(item => item.cartId === cartId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      cartId,
      productId: product.id,
      name: product.name,
      price: product.price,
      emoji: product.emoji,
      color: defaultColor,
      size: defaultSize,
      customText: "Ready for printing",
      qty: 1
    });
  }

  saveCart();
  showToast(`Added "${product.name}" to cart! 🛒`);
}

function modifyCartQty(cartId, delta) {
  const item = cart.find(i => i.cartId === cartId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.cartId !== cartId);
  }
  saveCart();
}

function removeFromCart(cartId) {
  cart = cart.filter(i => i.cartId !== cartId);
  saveCart();
  showToast("Item removed from cart");
}

// --------------------------------------------------------------------------
// CART DRAWER INTERACTIONS
// --------------------------------------------------------------------------
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartTrigger = document.getElementById("cartTrigger");
const floatingCartBtn = document.getElementById("floatingCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");

function openCartDrawer() {
  if (cartDrawer && cartBackdrop) {
    cartDrawer.classList.add("open");
    cartBackdrop.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
}

function closeCartDrawer() {
  if (cartDrawer && cartBackdrop) {
    cartDrawer.classList.remove("open");
    cartBackdrop.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
}

if (cartTrigger) cartTrigger.addEventListener("click", openCartDrawer);
if (floatingCartBtn) floatingCartBtn.addEventListener("click", openCartDrawer);
if (closeCartBtn) closeCartBtn.addEventListener("click", closeCartDrawer);
if (cartBackdrop) cartBackdrop.addEventListener("click", closeCartDrawer);

// WhatsApp Checkout Handler
if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) return;

    let messageLines = [
      "🛒 *PRINT FOUNTAIN - ORDER ENQUIRY*",
      "━━━━━━━━━━━━━━━━━━━━━━━━━",
      ""
    ];

    cart.forEach((item, index) => {
      messageLines.push(`${index + 1}. *${item.name}*`);
      if (item.color) messageLines.push(`   • Color: ${item.color}`);
      if (item.size) messageLines.push(`   • Size: ${item.size}`);
      if (item.customText) messageLines.push(`   • Custom Text/Note: "${item.customText}"`);
      messageLines.push(`   • Qty: ${item.qty} × ₹${item.price} = ₹${(item.qty * item.price).toLocaleString("en-IN")}`);
      messageLines.push("");
    });

    const subtotal = calculateSubtotal();
    const totalItems = calculateTotalItems();

    messageLines.push("━━━━━━━━━━━━━━━━━━━━━━━━━");
    messageLines.push(`*Total Items:* ${totalItems}`);
    messageLines.push(`*Estimated Subtotal:* ₹${subtotal.toLocaleString("en-IN")}`);
    messageLines.push("*Design Proof:* 100% FREE before printing");
    messageLines.push("");
    messageLines.push("Hi Print Fountain! I would like to place this order. Please guide me on sharing my high-resolution logo/photos for the design proof.");

    const encodedText = encodeURIComponent(messageLines.join("\n"));
    window.open(`https://wa.me/${SHOP_WHATSAPP_NUMBER}?text=${encodedText}`, "_blank", "noopener,noreferrer");
  });
}

// --------------------------------------------------------------------------
// PRODUCT CUSTOMIZER & QUICK VIEW MODAL
// --------------------------------------------------------------------------
const productModal = document.getElementById("productModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalContent = document.getElementById("modalContent");
const closeModalBtn = document.getElementById("closeModalBtn");

let activeCustomizerProduct = null;
let selectedColor = "";
let selectedSize = "";
let modalQty = 1;

function openProductCustomizer(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product || !productModal || !modalContent) return;

  activeCustomizerProduct = product;
  selectedColor = product.colors && product.colors.length > 0 ? product.colors[0].name : "";
  selectedSize = product.hasSizes ? product.sizes[1] || "M" : "";
  modalQty = 1;

  renderModalContent();

  productModal.classList.add("open");
  if (modalBackdrop) modalBackdrop.classList.add("open");
  productModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProductModal() {
  if (productModal && modalBackdrop) {
    productModal.classList.remove("open");
    modalBackdrop.classList.remove("open");
    productModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
}

if (closeModalBtn) closeModalBtn.addEventListener("click", closeProductModal);
if (modalBackdrop) modalBackdrop.addEventListener("click", closeProductModal);

// Close modals on Escape key
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeProductModal();
    closeCartDrawer();
  }
});

function calculateDiscountedPrice(basePrice, qty) {
  let discountRate = 0;
  if (qty >= 50) discountRate = 0.30;
  else if (qty >= 25) discountRate = 0.20;
  else if (qty >= 10) discountRate = 0.10;

  const unitPrice = Math.round(basePrice * (1 - discountRate));
  return { unitPrice, discountRate, total: unitPrice * qty };
}

function renderModalContent() {
  if (!activeCustomizerProduct || !modalContent) return;

  const p = activeCustomizerProduct;
  const pricing = calculateDiscountedPrice(p.price, modalQty);

  // Swatches HTML
  const swatchesHTML = p.colors.map(c => `
    <button type="button" 
      class="color-swatch-btn ${c.name === selectedColor ? "selected" : ""}" 
      style="background: ${c.hex};" 
      title="${c.name}" 
      onclick="selectCustomizerColor('${c.name.replace(/'/g, "\\'")}')">
    </button>
  `).join("");

  // Sizes HTML
  const sizesHTML = p.hasSizes ? `
    <div>
      <span class="option-label">Choose Size: <strong>${selectedSize}</strong></span>
      <div class="size-group">
        ${p.sizes.map(s => `
          <button type="button" 
            class="size-btn ${s === selectedSize ? "selected" : ""}" 
            onclick="selectCustomizerSize('${s}')">
            ${s}
          </button>
        `).join("")}
      </div>
    </div>
  ` : "";

  // Bulk discount notice
  let discountBanner = "";
  if (pricing.discountRate > 0) {
    discountBanner = `<span class="bulk-savings-pill">🎉 ${Math.round(pricing.discountRate * 100)}% Bulk Discount Applied!</span>`;
  } else {
    discountBanner = `<small style="font-size:11px; color:#87859c;">Order 10+ for 10% off, 25+ for 20% off</small>`;
  }

  modalContent.innerHTML = `
    <div class="modal-grid">
      <div class="modal-visual-side">
        <span class="badge-pill ${p.badgeClass}" style="position:absolute; top:20px; left:20px;">${p.badge}</span>
        ${generateMockupHTML(p)}
      </div>

      <div class="modal-form-side">
        <div class="modal-header-meta">
          <span class="prod-category">${p.categoryName}</span>
          <span class="min-order">${p.minOrder}</span>
        </div>

        <h3 class="modal-title">${p.name}</h3>

        <div class="modal-price-box">
          <span class="modal-price" id="modalPriceDisplay">₹${pricing.total.toLocaleString("en-IN")}</span>
          <span class="modal-strike">₹${(p.strikePrice * modalQty).toLocaleString("en-IN")}</span>
          ${modalQty > 1 ? `<small style="font-size:12px; color:#858398;">(₹${pricing.unitPrice} each)</small>` : ""}
        </div>

        <p class="modal-desc">${p.description}</p>

        <!-- Color Selector -->
        <div>
          <span class="option-label">Select Color: <strong>${selectedColor}</strong></span>
          <div class="swatch-group">${swatchesHTML}</div>
        </div>

        <!-- Size Selector -->
        ${sizesHTML}

        <!-- Custom Text/Note Input -->
        <div>
          <label class="option-label" for="modalCustomText">Enter Custom Print Text / Details:</label>
          <input type="text" id="modalCustomText" class="custom-text-input" placeholder="${p.customPlaceholder}">
        </div>

        <!-- Quantity & Bulk Savings -->
        <div class="modal-qty-row">
          <div>
            <span class="option-label" style="margin-bottom:2px;">Quantity</span>
            ${discountBanner}
          </div>
          <div class="cart-qty-stepper">
            <button class="qty-step-btn" onclick="stepModalQty(-1)" aria-label="Decrease quantity">−</button>
            <span class="qty-display" id="modalQtyDisplay">${modalQty}</span>
            <button class="qty-step-btn" onclick="stepModalQty(1)" aria-label="Increase quantity">+</button>
          </div>
        </div>

        <!-- Actions -->
        <div class="modal-actions-grid">
          <button class="modal-add-cart-btn" onclick="confirmModalAddToCart()">
            + Add to Cart 🛒
          </button>
          <button class="modal-direct-whatsapp-btn" onclick="confirmModalDirectWhatsApp()">
            Order on WhatsApp 💬
          </button>
        </div>
      </div>
    </div>
  `;
}

function selectCustomizerColor(colorName) {
  selectedColor = colorName;
  renderModalContent();
}

function selectCustomizerSize(sizeName) {
  selectedSize = sizeName;
  renderModalContent();
}

function stepModalQty(delta) {
  modalQty = Math.max(1, modalQty + delta);
  renderModalContent();
}

function confirmModalAddToCart() {
  if (!activeCustomizerProduct) return;

  const customTextInput = document.getElementById("modalCustomText");
  const customText = customTextInput ? customTextInput.value.trim() : "";
  const pricing = calculateDiscountedPrice(activeCustomizerProduct.price, modalQty);

  const cartId = `${activeCustomizerProduct.id}_${selectedColor}_${selectedSize}_${encodeURIComponent(customText || "none")}`;

  const existing = cart.find(item => item.cartId === cartId);
  if (existing) {
    existing.qty += modalQty;
  } else {
    cart.push({
      cartId,
      productId: activeCustomizerProduct.id,
      name: activeCustomizerProduct.name,
      price: pricing.unitPrice,
      emoji: activeCustomizerProduct.emoji,
      color: selectedColor,
      size: selectedSize,
      customText: customText || "Custom Design Proof Requested",
      qty: modalQty
    });
  }

  saveCart();
  closeProductModal();
  openCartDrawer();
  showToast(`Added ${modalQty} × "${activeCustomizerProduct.name}" to cart! 🎉`);
}

function confirmModalDirectWhatsApp() {
  if (!activeCustomizerProduct) return;

  const customTextInput = document.getElementById("modalCustomText");
  const customText = customTextInput ? customTextInput.value.trim() : "";
  const pricing = calculateDiscountedPrice(activeCustomizerProduct.price, modalQty);

  const lines = [
    "👋 *HELLO PRINT FOUNTAIN!*",
    "I would like to order this customized product:",
    "",
    `🛍️ *Product:* ${activeCustomizerProduct.name}`,
    `🎨 *Color:* ${selectedColor || "Standard"}`,
    activeCustomizerProduct.hasSizes ? `📏 *Size:* ${selectedSize}` : "",
    customText ? `✍️ *Custom Text / Instructions:* "${customText}"` : "✍️ *Customization:* Need custom logo/photo proof",
    `🔢 *Quantity:* ${modalQty} pc(s)`,
    `💰 *Estimated Total:* ₹${pricing.total.toLocaleString("en-IN")}`,
    "",
    "Please let me know how to send my high-resolution artwork or photos."
  ].filter(Boolean);

  const text = encodeURIComponent(lines.join("\n"));
  window.open(`https://wa.me/${SHOP_WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener,noreferrer");
}

// --------------------------------------------------------------------------
// Toast Notification
// --------------------------------------------------------------------------
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("cartToast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// --------------------------------------------------------------------------
// Contact Enquiry Form Submission
// --------------------------------------------------------------------------
const enquiryForm = document.getElementById("enquiryForm");
if (enquiryForm) {
  enquiryForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const service = document.getElementById("serviceSelect").value;
    const message = document.getElementById("customerMessage").value.trim();

    if (!name || !phone || !service) return;

    if (SHOP_WHATSAPP_NUMBER.includes("X")) {
      const statusEl = document.getElementById("formStatus");
      if (statusEl) {
        statusEl.textContent =
          "Demo mode: add the shop owner's WhatsApp number in script.js to activate enquiries.";
      }
      return;
    }

    const text = `Hello Print Fountain!%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AService: ${encodeURIComponent(service)}%0AMessage: ${encodeURIComponent(message || "Please contact me with more details.")}`;
    window.open(`https://wa.me/${SHOP_WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener,noreferrer");
  });
}

// --------------------------------------------------------------------------
// Initial Load Initialization
// --------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  updateProductGrid();
  updateCartUI();
});

// Run immediate render in case DOMContentLoaded already fired
updateProductGrid();
updateCartUI();
