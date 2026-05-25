// =========================================
// SHOPLIFY — Data & State Management
// =========================================

const ShoplifyData = (() => {
  // ---- Product Catalog ----
  // ---- Default Seller ----
  const defaultSellerId = 1001;

  const products = [
    { id: 1, name: "Wireless Bluetooth Earbuds Pro", category: "electronics", price: 29.99, originalPrice: 59.99, image: "https://picsum.photos/seed/earbuds/400", images: ["https://picsum.photos/seed/earbuds/400","https://picsum.photos/seed/earbuds2/400","https://picsum.photos/seed/earbuds3/400"], rating: 4.8, reviews: 2341, sold: 5200, location: "Kuala Lumpur", description: "Premium wireless earbuds with active noise cancellation, 30-hour battery life, and IPX5 water resistance. Crystal clear audio with deep bass.", variations: ["Black","White","Navy"], stock: 156, flash: true, sellerId: 1001 },
    { id: 2, name: "Smart Watch Fitness Tracker Band", category: "electronics", price: 24.99, originalPrice: 49.99, image: "https://picsum.photos/seed/smartwatch/400", images: ["https://picsum.photos/seed/smartwatch/400","https://picsum.photos/seed/watch2/400"], rating: 4.6, reviews: 1823, sold: 3100, location: "Penang", description: "Track your fitness goals with heart rate monitor, sleep tracking, and 14-day battery life. Compatible with iOS and Android.", variations: ["Black","Pink","Green"], stock: 89, flash: true },
    { id: 3, name: "Portable Power Bank 20000mAh", category: "electronics", price: 19.99, originalPrice: 35.99, image: "https://picsum.photos/seed/powerbank/400", images: ["https://picsum.photos/seed/powerbank/400"], rating: 4.7, reviews: 3456, sold: 8900, location: "Johor Bahru", description: "Fast charging power bank with dual USB ports and USB-C input. Slim design fits in your pocket.", variations: ["Black","White"], stock: 234 },
    { id: 4, name: "USB-C Hub Multiport Adapter 7-in-1", category: "electronics", price: 22.50, originalPrice: 39.99, image: "https://picsum.photos/seed/usbhub/400", images: ["https://picsum.photos/seed/usbhub/400"], rating: 4.5, reviews: 876, sold: 2100, location: "Selangor", description: "7-in-1 USB-C hub with HDMI 4K, USB 3.0, SD card reader, and PD charging.", variations: ["Silver","Space Gray"], stock: 67 },
    { id: 5, name: "Mechanical Gaming Keyboard RGB", category: "electronics", price: 45.99, originalPrice: 79.99, image: "https://picsum.photos/seed/keyboard/400", images: ["https://picsum.photos/seed/keyboard/400","https://picsum.photos/seed/keyboard2/400"], rating: 4.9, reviews: 1234, sold: 3400, location: "Kuala Lumpur", description: "Hot-swappable mechanical keyboard with RGB backlighting and PBT keycaps.", variations: ["Red Switch","Blue Switch","Brown Switch"], stock: 45, flash: true },
    { id: 6, name: "Oversized Cotton T-Shirt Unisex", category: "fashion", price: 12.99, originalPrice: 24.99, image: "https://picsum.photos/seed/tshirt/400", images: ["https://picsum.photos/seed/tshirt/400","https://picsum.photos/seed/tshirt2/400"], rating: 4.4, reviews: 5678, sold: 15000, location: "Kuala Lumpur", description: "Premium 100% cotton oversized tee. Soft, breathable, and perfect for everyday wear.", variations: ["S","M","L","XL","XXL"], stock: 500 },
    { id: 7, name: "High Waist Cargo Pants Women", category: "fashion", price: 28.99, originalPrice: 55.99, image: "https://picsum.photos/seed/cargo/400", images: ["https://picsum.photos/seed/cargo/400"], rating: 4.6, reviews: 2345, sold: 6700, location: "Penang", description: "Trendy high-waist cargo pants with multiple pockets. Comfortable stretch fabric.", variations: ["Black","Khaki","Army Green"], stock: 178 },
    { id: 8, name: "Canvas Sneakers Classic Low-Top", category: "fashion", price: 18.50, originalPrice: 32.99, image: "https://picsum.photos/seed/sneakers/400", images: ["https://picsum.photos/seed/sneakers/400"], rating: 4.3, reviews: 1890, sold: 4500, location: "Johor Bahru", description: "Classic canvas sneakers with rubber sole. Lightweight and versatile for any outfit.", variations: ["White","Black","Navy","Red"], stock: 220 },
    { id: 9, name: "Minimalist Crossbody Bag Leather", category: "fashion", price: 35.99, originalPrice: 69.99, image: "https://picsum.photos/seed/crossbody/400", images: ["https://picsum.photos/seed/crossbody/400"], rating: 4.7, reviews: 987, sold: 2300, location: "Selangor", description: "Genuine leather crossbody bag with adjustable strap. Multiple compartments.", variations: ["Brown","Black","Tan"], stock: 56, flash: true },
    { id: 10, name: "Polarized Sunglasses UV400 Protection", category: "fashion", price: 14.99, originalPrice: 29.99, image: "https://picsum.photos/seed/sunglasses/400", images: ["https://picsum.photos/seed/sunglasses/400"], rating: 4.5, reviews: 3456, sold: 8900, location: "Kuala Lumpur", description: "Stylish polarized sunglasses with full UV400 protection. Lightweight TR90 frame.", variations: ["Black","Tortoise","Blue"], stock: 340 },
    { id: 11, name: "Nordic Ceramic Vase Set Modern", category: "home", price: 22.99, originalPrice: 42.99, image: "https://picsum.photos/seed/vase/400", images: ["https://picsum.photos/seed/vase/400"], rating: 4.8, reviews: 654, sold: 1800, location: "Penang", description: "Set of 3 minimalist ceramic vases. Perfect for modern home decor.", variations: ["White","Matte Black","Sage Green"], stock: 78 },
    { id: 12, name: "LED Desk Lamp Touch Control", category: "home", price: 26.50, originalPrice: 45.99, image: "https://picsum.photos/seed/desklamp/400", images: ["https://picsum.photos/seed/desklamp/400"], rating: 4.6, reviews: 1234, sold: 3200, location: "Kuala Lumpur", description: "Modern LED desk lamp with 5 brightness levels and 3 color temperatures. USB charging port.", variations: ["White","Black"], stock: 123 },
    { id: 13, name: "Bamboo Organizer Desk Set", category: "home", price: 18.99, originalPrice: 34.99, image: "https://picsum.photos/seed/organizer/400", images: ["https://picsum.photos/seed/organizer/400"], rating: 4.4, reviews: 876, sold: 2100, location: "Selangor", description: "Multi-compartment bamboo desk organizer. Eco-friendly and durable.", variations: ["Natural","Dark Brown"], stock: 167 },
    { id: 14, name: "Scented Candle Gift Set Premium", category: "home", price: 16.99, originalPrice: 32.99, image: "https://picsum.photos/seed/candle/400", images: ["https://picsum.photos/seed/candle/400"], rating: 4.9, reviews: 2345, sold: 5600, location: "Johor Bahru", description: "Set of 4 luxury scented candles. Lavender, vanilla, rose, and ocean breeze.", variations: ["4-Pack","8-Pack"], stock: 89, flash: true },
    { id: 15, name: "Memory Foam Pillow Ergonomic", category: "home", price: 32.99, originalPrice: 59.99, image: "https://picsum.photos/seed/pillow/400", images: ["https://picsum.photos/seed/pillow/400"], rating: 4.7, reviews: 1567, sold: 4200, location: "Kuala Lumpur", description: "Contour memory foam pillow for neck support. Cooling gel-infused foam.", variations: ["Standard","Queen"], stock: 145 },
    { id: 16, name: "Vitamin C Brightening Serum 30ml", category: "beauty", price: 15.99, originalPrice: 29.99, image: "https://picsum.photos/seed/serum/400", images: ["https://picsum.photos/seed/serum/400"], rating: 4.8, reviews: 4567, sold: 12000, location: "Kuala Lumpur", description: "20% Vitamin C serum with hyaluronic acid. Brightens and evens skin tone.", variations: ["30ml","60ml"], stock: 234, flash: true },
    { id: 17, name: "Jade Roller & Gua Sha Set", category: "beauty", price: 11.99, originalPrice: 24.99, image: "https://picsum.photos/seed/jaderoller/400", images: ["https://picsum.photos/seed/jaderoller/400"], rating: 4.5, reviews: 2345, sold: 6700, location: "Penang", description: "Natural jade facial roller and gua sha tool. Reduces puffiness and promotes circulation.", variations: ["Jade Green","Rose Quartz"], stock: 178 },
    { id: 18, name: "Moisturizing Lip Tint Set 6 Colors", category: "beauty", price: 8.99, originalPrice: 18.99, image: "https://picsum.photos/seed/liptint/400", images: ["https://picsum.photos/seed/liptint/400"], rating: 4.6, reviews: 3456, sold: 9800, location: "Selangor", description: "Long-lasting moisturizing lip tints. Lightweight formula with natural finish.", variations: ["Set A (Warm)","Set B (Cool)"], stock: 456 },
    { id: 19, name: "Hair Care Oil Argan Treatment", category: "beauty", price: 13.50, originalPrice: 26.99, image: "https://picsum.photos/seed/hairoil/400", images: ["https://picsum.photos/seed/hairoil/400"], rating: 4.7, reviews: 1234, sold: 3400, location: "Johor Bahru", description: "100% pure argan oil for hair repair and shine. Lightweight and non-greasy.", variations: ["50ml","100ml"], stock: 167 },
    { id: 20, name: "Sheet Mask Pack 10 Pieces", category: "beauty", price: 9.99, originalPrice: 19.99, image: "https://picsum.photos/seed/sheetmask/400", images: ["https://picsum.photos/seed/sheetmask/400"], rating: 4.4, reviews: 5678, sold: 15000, location: "Kuala Lumpur", description: "Hydrating sheet masks with aloe vera, tea tree, and collagen. For all skin types.", variations: ["Hydrating","Brightening","Anti-Aging"], stock: 567 },
    { id: 21, name: "Yoga Mat Non-Slip Premium 6mm", category: "sports", price: 21.99, originalPrice: 39.99, image: "https://picsum.photos/seed/yogamat/400", images: ["https://picsum.photos/seed/yogamat/400"], rating: 4.8, reviews: 1890, sold: 4500, location: "Selangor", description: "Eco-friendly TPE yoga mat with alignment lines. Non-slip surface on both sides.", variations: ["Purple","Blue","Black","Pink"], stock: 123 },
    { id: 22, name: "Resistance Bands Set 5 Levels", category: "sports", price: 12.99, originalPrice: 24.99, image: "https://picsum.photos/seed/bands/400", images: ["https://picsum.photos/seed/bands/400"], rating: 4.6, reviews: 2345, sold: 6700, location: "Kuala Lumpur", description: "Set of 5 resistance bands from light to extra heavy. Perfect for home workouts.", variations: ["Standard","Heavy Duty"], stock: 234 },
    { id: 23, name: "Insulated Water Bottle 750ml", category: "sports", price: 16.50, originalPrice: 32.99, image: "https://picsum.photos/seed/waterbottle/400", images: ["https://picsum.photos/seed/waterbottle/400"], rating: 4.7, reviews: 3456, sold: 8900, location: "Penang", description: "Double-wall vacuum insulated stainless steel bottle. Keeps drinks cold 24h or hot 12h.", variations: ["Black","White","Rose Gold","Ocean Blue"], stock: 178 },
    { id: 24, name: "Running Shoes Lightweight Mesh", category: "sports", price: 38.99, originalPrice: 69.99, image: "https://picsum.photos/seed/runshoes/400", images: ["https://picsum.photos/seed/runshoes/400"], rating: 4.5, reviews: 1234, sold: 3400, location: "Johor Bahru", description: "Ultra-lightweight running shoes with breathable mesh upper and cushioned sole.", variations: ["40","41","42","43","44","45"], stock: 89 },
    { id: 25, name: "Jump Rope Speed Training Pro", category: "sports", price: 8.99, originalPrice: 16.99, image: "https://picsum.photos/seed/jumprope/400", images: ["https://picsum.photos/seed/jumprope/400"], rating: 4.3, reviews: 876, sold: 2100, location: "Kuala Lumpur", description: "Adjustable speed jump rope with ball bearings. Perfect for cardio and HIIT workouts.", variations: ["Black","Red"], stock: 345 },
    { id: 26, name: "Korean Instant Ramen Variety Pack", category: "food", price: 14.99, originalPrice: 22.99, image: "https://picsum.photos/seed/ramen/400", images: ["https://picsum.photos/seed/ramen/400"], rating: 4.9, reviews: 6789, sold: 23000, location: "Kuala Lumpur", description: "Assorted pack of 10 popular Korean instant ramen. Includes spicy, cheese, and original flavors.", variations: ["10-Pack","20-Pack"], stock: 567 },
    { id: 27, name: "Matcha Green Tea Powder Premium", category: "food", price: 18.99, originalPrice: 34.99, image: "https://picsum.photos/seed/matcha/400", images: ["https://picsum.photos/seed/matcha/400"], rating: 4.7, reviews: 1234, sold: 3400, location: "Penang", description: "Ceremonial grade matcha powder from Japan. Rich umami flavor, perfect for lattes.", variations: ["30g","100g"], stock: 123 },
    { id: 28, name: "Mixed Nuts & Trail Mix 500g", category: "food", price: 11.50, originalPrice: 21.99, image: "https://picsum.photos/seed/trailmix/400", images: ["https://picsum.photos/seed/trailmix/400"], rating: 4.5, reviews: 2345, sold: 5600, location: "Selangor", description: "Premium blend of almonds, cashews, walnuts, cranberries, and dark chocolate chips.", variations: ["500g","1kg"], stock: 234 },
    { id: 29, name: "Artisan Coffee Beans 1kg Arabica", category: "food", price: 24.99, originalPrice: 44.99, image: "https://picsum.photos/seed/coffeebeans/400", images: ["https://picsum.photos/seed/coffeebeans/400"], rating: 4.8, reviews: 1567, sold: 4200, location: "Johor Bahru", description: "Single-origin Arabica beans from Ethiopia. Medium roast with chocolate and berry notes.", variations: ["Whole Bean","Ground"], stock: 89 },
    { id: 30, name: "Honey Raw Organic Wildflower 500g", category: "food", price: 13.99, originalPrice: 25.99, image: "https://picsum.photos/seed/honey/400", images: ["https://picsum.photos/seed/honey/400"], rating: 4.6, reviews: 987, sold: 2800, location: "Kuala Lumpur", description: "100% raw, unfiltered wildflower honey. No additives or preservatives.", variations: ["500g","1kg"], stock: 156 },
  ];

  const categories = [
    { id: "electronics", name: "Electronics", icon: "fas fa-laptop", color: "#4A90D9", bg: "#E8F0FE" },
    { id: "fashion", name: "Fashion", icon: "fas fa-tshirt", color: "#E84393", bg: "#FDE8F0" },
    { id: "home", name: "Home & Living", icon: "fas fa-couch", color: "#00B894", bg: "#E0F7EF" },
    { id: "beauty", name: "Beauty", icon: "fas fa-spa", color: "#D63384", bg: "#FCE4EC" },
    { id: "sports", name: "Sports", icon: "fas fa-dumbbell", color: "#FF6B35", bg: "#FFF0E9" },
    { id: "food", name: "Food & Beverages", icon: "fas fa-utensils", color: "#F39C12", bg: "#FFF8E1" },
  ];

  const vouchers = [
    { code: "WELCOME10", discount: 10, type: "percent", minSpend: 20, desc: "10% off for new users" },
    { code: "FREESHIP", discount: 0, type: "shipping", minSpend: 15, desc: "Free shipping on orders above RM15" },
    { code: "SAVE5", discount: 5, type: "fixed", minSpend: 30, desc: "RM5 off orders above RM30" },
  ];

  const sampleReviews = [
    { user: "Sarah M.", rating: 5, date: "2026-05-10", text: "Absolutely love this product! Quality exceeded my expectations. Will definitely buy again.", helpful: 24 },
    { user: "Ahmad K.", rating: 4, date: "2026-05-08", text: "Good quality for the price. Shipping was fast too. Minor packaging issue but product was fine.", helpful: 12 },
    { user: "Lisa T.", rating: 5, date: "2026-05-05", text: "This is my second purchase. Consistent quality every time. Highly recommended!", helpful: 18 },
    { user: "James W.", rating: 3, date: "2026-05-01", text: "Decent product but took longer to arrive than expected. Product itself is okay.", helpful: 5 },
    { user: "Nur A.", rating: 5, date: "2026-04-28", text: "Perfect gift for my friend! She loved it. The packaging was beautiful too.", helpful: 31 },
  ];

  // ---- LocalStorage Helpers ----
  const get = (key, def = null) => { try { const d = localStorage.getItem('shoplify_' + key); return d ? JSON.parse(d) : def; } catch { return def; } };
  const set = (key, val) => { localStorage.setItem('shoplify_' + key, JSON.stringify(val)); };

  // ---- Cart ----
  const getCart = () => get('cart', []);
  const saveCart = (cart) => set('cart', cart);
  const addToCart = (productId, qty = 1, variation = null) => {
    const cart = getCart();
    const existing = cart.find(i => i.productId === productId && i.variation === variation);
    if (existing) { existing.qty += qty; } else { cart.push({ productId, qty, variation }); }
    saveCart(cart);
    return cart;
  };
  const removeFromCart = (productId, variation = null) => {
    let cart = getCart().filter(i => !(i.productId === productId && i.variation === variation));
    saveCart(cart);
    return cart;
  };
  const updateCartQty = (productId, qty, variation = null) => {
    const cart = getCart();
    const item = cart.find(i => i.productId === productId && i.variation === variation);
    if (item) { item.qty = Math.max(1, qty); }
    saveCart(cart);
    return cart;
  };
  const clearCart = () => saveCart([]);
  const getCartCount = () => getCart().reduce((sum, i) => sum + i.qty, 0);
  const getCartTotal = () => {
    return getCart().reduce((sum, item) => {
      const p = products.find(pr => pr.id === item.productId);
      return p ? sum + p.price * item.qty : sum;
    }, 0);
  };

  // ---- Wishlist ----
  const getWishlist = () => get('wishlist', []);
  const toggleWishlist = (productId) => {
    let wl = getWishlist();
    if (wl.includes(productId)) { wl = wl.filter(id => id !== productId); } else { wl.push(productId); }
    set('wishlist', wl);
    return wl;
  };
  const isWishlisted = (productId) => getWishlist().includes(productId);

  // ---- Seed Admin Account ----
  const seedAdmin = () => {
    const users = get('users', []);
    if (!users.find(u => u.email === 'admin@shoplify.com')) {
      users.push({ id: 9999, name: 'Admin', email: 'admin@shoplify.com', password: 'admin123', role: 'admin', joined: '2025-01-01T00:00:00Z', addresses: [] });
      set('users', users);
    }
    // Seed a sample seller
    if (!users.find(u => u.email === 'seller@shoplify.com')) {
      users.push({ id: 1001, name: 'TechGadget Store', email: 'seller@shoplify.com', password: 'seller123', role: 'seller', joined: '2025-06-01T00:00:00Z', addresses: [{ id: 1, name: 'TechGadget Store', phone: '011-2233445', address: '45 Jalan Tech, Cyberjaya 63000', isDefault: true }], shop: { name: 'TechGadget Official', description: 'Your trusted source for electronics and gadgets.', rating: 4.8, followers: 12500, products: 30, status: 'approved', joined: '2025-06-01' } });
      set('users', users);
    }
  };
  seedAdmin();

  // ---- User Auth ----
  const getUsers = () => get('users', []);
  const getCurrentUser = () => get('currentUser', null);
  const isAdmin = () => { const u = getCurrentUser(); return u && u.role === 'admin'; };
  const isSeller = () => { const u = getCurrentUser(); return u && u.role === 'seller'; };
  const register = (name, email, password, role = 'user') => {
    const users = getUsers();
    if (users.find(u => u.email === email)) return { success: false, message: 'Email already registered' };
    const user = { id: Date.now(), name, email, password, role, joined: new Date().toISOString(), addresses: [{ id: 1, name, phone: '012-3456789', address: '123 Jalan Example, Taman Test, 50000 Kuala Lumpur', isDefault: true }] };
    if (role === 'seller') user.shop = { name: name, description: '', rating: 0, followers: 0, products: 0, status: 'pending', joined: new Date().toISOString().split('T')[0] };
    users.push(user);
    set('users', users);
    set('currentUser', user);
    return { success: true, user };
  };
  const login = (email, password) => {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return { success: false, message: 'Invalid email or password' };
    set('currentUser', user);
    return { success: true, user };
  };
  const logout = () => { localStorage.removeItem('shoplify_currentUser'); };
  const updateProfile = (data) => {
    const user = getCurrentUser();
    if (!user) return;
    Object.assign(user, data);
    set('currentUser', user);
    const users = getUsers();
    const idx = users.findIndex(u => u.id === user.id);
    if (idx >= 0) { users[idx] = user; set('users', users); }
  };

  // ---- Admin: User Management ----
  const getAllUsers = () => getUsers();
  const toggleUserBan = (userId) => {
    const users = getUsers();
    const u = users.find(x => x.id === userId);
    if (u) { u.banned = !u.banned; set('users', users); }
    return u;
  };

  // ---- Admin: Order Management ----
  const getAllOrders = () => get('orders', []);
  const updateOrderStatus = (orderId, status) => {
    const orders = getAllOrders();
    const order = orders.find(o => o.id === orderId);
    if (order) {
      order.status = status;
      const descs = { processing: 'Order is being processed', shipped: 'Package has been shipped', delivered: 'Package has been delivered' };
      order.timeline.push({ status: status.charAt(0).toUpperCase() + status.slice(1), time: new Date().toISOString(), desc: descs[status] || '' });
      set('orders', orders);
    }
    return order;
  };

  // ---- Admin: Voucher CRUD ----
  const getVouchers = () => get('vouchers_list', vouchers);
  const saveVouchers = (v) => set('vouchers_list', v);
  const addVoucher = (v) => { const list = getVouchers(); list.push(v); saveVouchers(list); return list; };
  const deleteVoucher = (code) => { const list = getVouchers().filter(v => v.code !== code); saveVouchers(list); return list; };

  // ---- Admin: Seller Management ----
  const getSellers = () => getUsers().filter(u => u.role === 'seller');
  const approveSellerById = (sellerId) => {
    const users = getUsers();
    const seller = users.find(u => u.id === sellerId && u.role === 'seller');
    if (seller && seller.shop) { seller.shop.status = 'approved'; set('users', users); }
    return seller;
  };
  const rejectSellerById = (sellerId) => {
    const users = getUsers();
    const seller = users.find(u => u.id === sellerId && u.role === 'seller');
    if (seller && seller.shop) { seller.shop.status = 'rejected'; set('users', users); }
    return seller;
  };

  // ---- Seller: Product CRUD ----
  const getSellerProducts = (sellerId) => {
    const custom = get('custom_products', []);
    const all = [...products, ...custom];
    return sellerId ? all.filter(p => p.sellerId === sellerId) : all;
  };
  const addProduct = (productData) => {
    const custom = get('custom_products', []);
    productData.id = Date.now();
    productData.rating = 0;
    productData.reviews = 0;
    productData.sold = 0;
    custom.push(productData);
    set('custom_products', custom);
    return productData;
  };
  const editProduct = (productId, data) => {
    const custom = get('custom_products', []);
    const idx = custom.findIndex(p => p.id === productId);
    if (idx >= 0) { Object.assign(custom[idx], data); set('custom_products', custom); return custom[idx]; }
    return null;
  };
  const deleteProduct = (productId) => {
    const custom = get('custom_products', []).filter(p => p.id !== productId);
    set('custom_products', custom);
    return custom;
  };
  const getSellerOrders = (sellerId) => {
    return getAllOrders().filter(o => o.items.some(i => {
      const p = [...products, ...get('custom_products', [])].find(pr => pr.id === i.productId);
      return p && p.sellerId === sellerId;
    }));
  };
  const getSellerEarnings = (sellerId) => {
    const orders = getSellerOrders(sellerId);
    let total = 0;
    orders.forEach(o => o.items.forEach(i => {
      const p = [...products, ...get('custom_products', [])].find(pr => pr.id === i.productId);
      if (p && p.sellerId === sellerId) total += p.price * i.qty;
    }));
    return total;
  };

  // ---- Orders ----
  const getOrders = () => get('orders', []);
  const placeOrder = (shippingAddress, paymentMethod, voucherCode = null) => {
    const cart = getCart();
    if (!cart.length) return null;
    let subtotal = getCartTotal();
    let discount = 0;
    let shipping = subtotal >= 15 ? 0 : 4.99;
    if (voucherCode) {
      const v = vouchers.find(vc => vc.code === voucherCode.toUpperCase());
      if (v && subtotal >= v.minSpend) {
        if (v.type === 'percent') discount = subtotal * v.discount / 100;
        else if (v.type === 'fixed') discount = v.discount;
        else if (v.type === 'shipping') shipping = 0;
      }
    }
    const order = {
      id: 'SHP' + Date.now().toString(36).toUpperCase(),
      items: cart.map(i => ({ ...i, product: products.find(p => p.id === i.productId) })),
      subtotal, discount, shipping,
      total: subtotal - discount + shipping,
      address: shippingAddress, payment: paymentMethod,
      status: 'processing', date: new Date().toISOString(),
      timeline: [{ status: 'Order Placed', time: new Date().toISOString(), desc: 'Your order has been placed successfully' }]
    };
    const orders = getOrders();
    orders.unshift(order);
    set('orders', orders);
    clearCart();
    return order;
  };

  // ---- Search ----
  const getAllProducts = () => [...products, ...get('custom_products', [])];
  const searchProducts = (query) => {
    if (!query) return [];
    const q = query.toLowerCase();
    return getAllProducts().filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
  };

  // ---- Theme ----
  const getTheme = () => get('theme', 'light');
  const setTheme = (theme) => { set('theme', theme); document.documentElement.setAttribute('data-theme', theme); };
  const toggleTheme = () => { const t = getTheme() === 'light' ? 'dark' : 'light'; setTheme(t); return t; };

  return {
    products, categories, vouchers, sampleReviews,
    getCart, addToCart, removeFromCart, updateCartQty, clearCart, getCartCount, getCartTotal,
    getWishlist, toggleWishlist, isWishlisted,
    register, login, logout, getCurrentUser, updateProfile, isAdmin, isSeller,
    getOrders, placeOrder, searchProducts, getAllProducts,
    getTheme, setTheme, toggleTheme,
    getProduct: (id) => getAllProducts().find(p => p.id === parseInt(id)),
    getProductsByCategory: (cat) => getAllProducts().filter(p => p.category === cat),
    getFlashDeals: () => getAllProducts().filter(p => p.flash),
    // Admin
    getAllUsers, toggleUserBan, getAllOrders, updateOrderStatus,
    getVouchers, addVoucher, deleteVoucher,
    getSellers, approveSellerById, rejectSellerById,
    // Seller
    getSellerProducts, addProduct, editProduct, deleteProduct,
    getSellerOrders, getSellerEarnings,
  };
})();
