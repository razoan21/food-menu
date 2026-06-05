// Food Data
const menuItems = [
    {
        id: 1,
        name: "Classic Wagyu Burger",
        category: "burger",
        price: 18.00,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        name: "Truffle Mushroom Pizza",
        category: "pizza",
        price: 24.00,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        name: "Caramel Macchiato",
        category: "drinks",
        price: 8.50,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1541167760496-162955ed8a9f?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 4,
        name: "Chocolate Lava Cake",
        category: "dessert",
        price: 12.00,
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1624353335566-3d7105830b5e?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 5,
        name: "Crispy Chicken Burger",
        category: "burger",
        price: 15.00,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1510627489930-0c1b0ba846b9?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 6,
        name: "Pepperoni Feast",
        category: "pizza",
        price: 21.00,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=500&q=80"
    }
];

// Cart State
let cart = [];

// DOM Elements
const menuContainer = document.getElementById('menu-container');
const filterBtns = document.querySelectorAll('.filter-btn');
const cartBtn = document.getElementById('cart-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCart = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.querySelector('.cart-count');

// Preloader
window.addEventListener('load', () => {
    document.querySelector('.loader-wrapper').style.display = 'none';
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Render Menu Items
function displayMenuItems(items) {
    let displayMenu = items.map((item) => {
        return `<div class="food-card" data-aos="fade-up">
                    <img src="${item.image}" alt="${item.name}" class="food-img">
                    <div class="food-info">
                        <h3>${item.name}</h3>
                        <div class="rating">
                            ${Array.from({length: 5}, (_, i) => 
                                `<i class="${i < Math.floor(item.rating) ? 'fas' : 'far'} fa-star"></i>`
                            ).join('')}
                            <span>(${item.rating})</span>
                        </div>
                        <div class="food-footer">
                            <span class="price">$${item.price.toFixed(2)}</span>
                            <div class="add-btn" onclick="addToCart(${item.id})">
                                <i class="fas fa-plus"></i>
                            </div>
                        </div>
                    </div>
                </div>`;
    }).join('');
    menuContainer.innerHTML = displayMenu;
}

// Initial Display
displayMenuItems(menuItems);

// Filtering Logic
filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        
        const category = e.target.dataset.filter;
        if (category === 'all') {
            displayMenuItems(menuItems);
        } else {
            const filteredItems = menuItems.filter(item => item.category === category);
            displayMenuItems(filteredItems);
        }
    });
});

// Cart Functions
function addToCart(id) {
    const item = menuItems.find(product => product.id === id);
    const itemInCart = cart.find(product => product.id === id);

    if (itemInCart) {
        itemInCart.quantity++;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    updateCart();
    openCartSidebar();
}

function updateCart() {
    // Update Count
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    cartCount.innerText = totalItems;

    // Render Cart Items
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>$${item.price} x ${item.quantity}</p>
            </div>
            <i class="fas fa-trash" onclick="removeFromCart(${item.id})" style="margin-left: auto; cursor: pointer; color: #ff4444;"></i>
        </div>
    `).join('');

    // Update Total
    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    cartTotal.innerText = `$${total.toFixed(2)}`;
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Sidebar Toggles
cartBtn.addEventListener('click', openCartSidebar);
closeCart.addEventListener('click', () => cartSidebar.classList.remove('active'));

function openCartSidebar() {
    cartSidebar.classList.add('active');
}

// Mobile Menu Toggle (Simple Implementation)
document.getElementById('mobile-menu').addEventListener('click', () => {
    document.querySelector('.nav-links').style.display = 
        document.querySelector('.nav-links').style.display === 'flex' ? 'none' : 'flex';
    document.querySelector('.nav-links').style.flexDirection = 'column';
    document.querySelector('.nav-links').style.position = 'absolute';
    document.querySelector('.nav-links').style.top = '70px';
    document.querySelector('.nav-links').style.left = '0';
    document.querySelector('.nav-links').style.width = '100%';
    document.querySelector('.nav-links').style.background = 'var(--bg-card)';
    document.querySelector('.nav-links').style.padding = '20px';
});