// Products Data
const products = [
    { id: 1, name: "Honey Amber Latte", price: 5.50, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAfRDEHokOapkIWfHaUZ1-RotbInXbGwQEIksYT2VEGLCbE8eUBfaATzcF8NwBkd090slOUK__s2rhZtxPhGPtpg6p3pOWBnT4xjcTIegs8yNgtScDDUH4s0MYM-KoxB2fYKZSgtacW3MeZlZFPkTGbEZRjY_DBwSx6BEimbLeWjI3uW8cM4EVuc675ODwVQKHzEn-39orX_TVYTlbqSNdtoPzrkmcmsQit2dKoCfMZ-iBSyrgt8E56K2fM94bOhS3bjDbPgKSjWAM", category: "Signature", desc: "Our signature espresso blended with local wildflower honey and steamed oat milk." },
    { id: 2, name: "Industrial Cold Brew", price: 4.50, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAaYBoK4kVjI_7RvnREcw1KmUmke8rTzL3Uv_GyOaDGqEGchvt5zimnwPjEQE2nMNn90EPhhSoc_nVAEC5DkIqcJBPaxfHIdqy60Aft5jdSM-Xm9wQSX-ygYt4og_UFLxthpNJ3IKuWOaMCtMnzDZgsnST73OUiDcxJHsLXWN5hKx5xWxH1kIvEemiLZ7bIpoNbasf0jh-_Jh_odP9hqRV47HroUYnvh_d0HyEZjQyYVv8srsNsjDe2jqI3p74w5RtCduTpqIaoGZM", category: "Brewed", desc: "Steeped for 24 hours, robust and smooth." },
    { id: 3, name: "Smoked Vanilla Latte", price: 6.00, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAfRDEHokOapkIWfHaUZ1-RotbInXbGwQEIksYT2VEGLCbE8eUBfaATzcF8NwBkd090slOUK__s2rhZtxPhGPtpg6p3pOWBnT4xjcTIegs8yNgtScDDUH4s0MYM-KoxB2fYKZSgtacW3MeZlZFPkTGbEZRjY_DBwSx6BEimbLeWjI3uW8cM4EVuc675ODwVQKHzEn-39orX_TVYTlbqSNdtoPzrkmcmsQit2dKoCfMZ-iBSyrgt8E56K2fM94bOhS3bjDbPgKSjWAM", category: "Signature", desc: "Rich espresso with charred vanilla bean and a hint of oak smoke." },
    { id: 4, name: "Rusty Nail Cortado", price: 4.75, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCkMTFCyw0EfMiRSVwG5dc8DziroHECjJj9I_0GIHPVvqppUTVtk6fideb5Hsoe9IjWVRVqQNsmCOCBypcTMby2CdYsA4n6HT8WyvYSzSUOA7OTeqfgi2sRHkUCP71OrbHURKfMZW2HLqttItOZAkKM6q6dotVfXVrFq9cWF4VvTVQ8OWpMp53_Omr5QQzrQjKn2h9oeiS2wyrVRJqcHdQFSQhUfKKBwz9FAUCZ21z0-21T62m8GDkPC9FwfOijWfTiyjlZfALKrs0", category: "Espresso", desc: "Equal parts robust espresso and steamed milk, dusted with cocoa." },
    { id: 5, name: "Ironclad Pour Over", price: 5.00, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDaOGx3VOby9gm29WPAysXBQoOclYVe9_HyH2-x4Pr-Ke1zSY8I3wvDqCsS0cMWSU4NIer4JXqKvV8_4WLNqFcbsboRQIWlzp8mCfN5_6diw-ez0723nQdadZwyWUPZUlISJ3J3wXb0xM4YkyWTk07KfKD4yIe-uh_ozJNq7TK-DRjEybqGxEcrXfUzhkqOZpu0jlOm2au82iyf4-Uo_YOHlsVMrd6KTIeL05wEh1N04DNpGkIr-v5BslfCgIvEdPkO9ACfK_Ye3Kg", category: "Brewed", desc: "Single-origin beans, featuring bright notes of bergamot." },
    { id: 6, name: "Charcoal Croissant", price: 4.00, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjN5ynlYecUs5OweBFwD0fO9ZzP1Kyl_LZRcvd23Fo3EVCAvMD9Ian8acRiQQyo9bTa2HSyF0fZaWb-bfhGCByRJh1kDR2TIqL84-O05LxitKmsWPw__YTv7QFd63SHXpSE3_1bYZtI-TV25X7uErvB2TpBbgo-T9TS0xWBVkY7E1HFh_ziLte1x_liNvMDw51ISuZ0Tn79unL8OiY7fC_3Rv1LabqCwWv6hr2v4XV_XmMojQc9pnkCDcYNyGoJpaVqXGhBCiWx7M", category: "Pastry", desc: "Flaky, buttery perfection from our local bakery partners." },
    { id: 7, name: "Classic Morning Brew", price: 3.50, image: "assets/menu/classic-brew.png", category: "Brewed", desc: "A smooth, medium-roast blend perfect for starting your day." },
    { id: 8, name: "Zeal Instant Premix", price: 12.00, image: "assets/menu/zeal-premix.png", category: "Retail", desc: "Premium instant coffee premix for a quick, barista-quality cup at home." },
    { id: 9, name: "Illy Espresso Roast", price: 15.50, image: "assets/menu/illy-espresso.png", category: "Retail", desc: "Classic illy roast, ground specifically for the perfect espresso." },
    { id: 10, name: "Black Coffee Can", price: 4.25, image: "assets/menu/black-coffee-can.png", category: "Ready-to-Drink", desc: "Chilled instant black coffee, bold and refreshing on the go." },
];

// Cart State
let cart = JSON.parse(localStorage.getItem('tavernCart')) || [];

// --- Utility Functions ---

function saveCart() {
    localStorage.setItem('tavernCart', JSON.stringify(cart));
    updateHeaderCartCount();
}

function updateHeaderCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.innerText = totalItems;
        
        // Pulse animation
        cartCount.classList.add('scale-125');
        setTimeout(() => cartCount.classList.remove('scale-125'), 200);
    }
}

// --- Cart Operations ---

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    
    // Optional: Toast or feedback
    console.log(`Added ${product.name} to cart.`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart(); // Re-render if on cart page
}

function updateQuantity(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            renderCart(); // Re-render if on cart page
        }
    }
}

// --- Page Rendering ---

function renderMenu() {
    const menuGrid = document.getElementById('menu-grid');
    if (!menuGrid) return;

    menuGrid.innerHTML = products.map(product => `
        <div class="group bg-gray-800/30 rounded-2xl overflow-hidden border border-gray-800 hover:border-amber-600 transition-all duration-500 transform hover:-translate-y-2">
            <div class="relative h-64 overflow-hidden">
                <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                <div class="absolute top-4 left-4 bg-amber-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                    ${product.category}
                </div>
            </div>
            <div class="p-6">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="text-xl font-bold text-white">${product.name}</h3>
                    <span class="text-amber-500 font-bold">$${product.price.toFixed(2)}</span>
                </div>
                <p class="text-gray-400 text-sm mb-6 font-serif italic">${product.desc}</p>
                <button onclick="addToCart(${product.id})" class="w-full py-3 bg-gray-800 hover:bg-amber-600 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2">
                    Order Now <span class="material-symbols-outlined text-sm">add_shopping_cart</span>
                </button>
            </div>
        </div>
    `).join('');
}

function renderCart() {
    const cartItemsList = document.getElementById('cart-items-list');
    const subtotalEl = document.getElementById('subtotal');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('total');

    if (!cartItemsList) return;

    if (cart.length === 0) {
        cartItemsList.innerHTML = `
            <div class="text-center py-20">
                <span class="material-symbols-outlined text-6xl text-gray-700 mb-4">shopping_cart_off</span>
                <p class="text-gray-500 text-lg">Your cart is empty.</p>
                <a href="index.html#menu" class="text-amber-600 font-bold mt-4 inline-block hover:underline">Go to Menu</a>
            </div>
        `;
        subtotalEl.innerText = "$0.00";
        taxEl.innerText = "$0.00";
        totalEl.innerText = "$0.00";
        return;
    }

    cartItemsList.innerHTML = cart.map(item => `
        <div class="bg-gray-800/20 p-6 rounded-2xl border border-gray-800 mb-6 flex flex-col md:flex-row gap-6 items-center">
            <div class="w-32 h-32 flex-shrink-0">
                <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover rounded-xl shadow-lg">
            </div>
            <div class="flex-grow">
                <div class="flex justify-between items-start">
                    <div>
                        <h3 class="text-xl font-bold text-white mb-1">${item.name}</h3>
                        <p class="text-gray-400 text-sm font-serif italic max-w-md mb-4">${item.desc}</p>
                        <div class="flex gap-2 mb-4">
                            <span class="text-[10px] px-2 py-0.5 bg-gray-800 text-gray-400 rounded uppercase font-bold border border-gray-700">Oat Milk</span>
                            <span class="text-[10px] px-2 py-0.5 bg-gray-800 text-gray-400 rounded uppercase font-bold border border-gray-700">Warmed</span>
                        </div>
                    </div>
                    <button onclick="removeFromCart(${item.id})" class="text-gray-500 hover:text-red-500 transition-colors">
                        <span class="material-symbols-outlined">close</span>
                    </button>
                </div>
                <div class="flex justify-between items-center">
                    <div class="flex items-center bg-gray-900 rounded-lg border border-gray-800 overflow-hidden">
                        <button onclick="updateQuantity(${item.id}, -1)" class="px-4 py-2 hover:bg-gray-800 text-white">-</button>
                        <span class="px-4 font-bold text-white w-10 text-center">${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)" class="px-4 py-2 hover:bg-gray-800 text-white">+</button>
                    </div>
                    <span class="text-xl font-bold text-amber-500">$${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            </div>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    subtotalEl.innerText = `$${subtotal.toFixed(2)}`;
    taxEl.innerText = `$${tax.toFixed(2)}`;
    totalEl.innerText = `$${total.toFixed(2)}`;
}

// --- Initialization ---

function init() {
    updateHeaderCartCount();
    renderMenu();
    renderCart();

    // Mobile Menu Toggle Logic
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            menuIcon.innerText = mobileMenu.classList.contains('hidden') ? 'menu' : 'close';
        });
    }

    // Header scroll effect
    const header = document.getElementById('main-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('py-2', 'shadow-2xl');
                header.classList.remove('py-4');
            } else {
                header.classList.remove('py-2', 'shadow-2xl');
                header.classList.add('py-4');
            }
        });
    }

    // Donation Selection Logic
    const donateButtons = document.querySelectorAll('.donate-opt');
    donateButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active classes from all
            donateButtons.forEach(b => {
                b.classList.remove('border-amber-600', 'bg-amber-50', 'text-amber-600');
                b.classList.add('border-gray-200', 'text-gray-900');
            });
            // Add active classes to clicked
            btn.classList.add('border-amber-600', 'bg-amber-50', 'text-amber-600');
            btn.classList.remove('border-gray-200', 'text-gray-900');
        });
    });
}

document.addEventListener('DOMContentLoaded', init);
