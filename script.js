// ==========================
// MOBILE MENU TOGGLE
// ==========================
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});


// ==========================
// SELECT ELEMENTS
// ==========================
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const closeCartBtn = document.getElementById('closeCartBtn');
const overlay = document.getElementById('overlay');

const cartItemsContainer = document.getElementById('cartItems');
const cartCount = document.getElementById('cart-count');
const cartCountHeader = document.getElementById('cart-count-header'); 
const cartTotal = document.getElementById('cartTotal');

const addToCartBtns = document.querySelectorAll('.add-to-cart');

// ==========================
// CART DATA
// ==========================
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// ==========================
// SAVE CART
// ==========================
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// ==========================
// UPDATE CART UI
// ==========================
function updateCartUI() {
    cartItemsContainer.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        count += item.quantity;

        const li = document.createElement('li');
        li.classList.add('cart-item');

        li.innerHTML = `
            <img src="images/${item.img}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>₦${item.price.toLocaleString()}</p>

                <div class="quantity-box">
                    <button class="decrease" data-index="${index}">-</button>
                    <span>${item.quantity}</span>
                    <button class="increase" data-index="${index}">+</button>
                </div>

                <button class="remove" data-index="${index}">Remove</button>
            </div>
        `;
        cartItemsContainer.appendChild(li);
    });

    cartCount.textContent = count;
    cartCountHeader.textContent = count;
    cartTotal.textContent = "₦" + total.toLocaleString();
}

// ==========================
// ADD TO CART
// ==========================
addToCartBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const name = btn.dataset.name;
        const price = Number(btn.dataset.price);
        const imgFile = btn.parentElement.querySelector('img').src.split("/").pop();

        const existing = cart.find(item => item.name === name);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({
                name,
                price,
                img: imgFile,
                quantity: 1
            });
        }

        updateCartUI();
        saveCart();
        cartSidebar.classList.add('active');
        overlay.classList.add('active');
    });
});

// ==========================
// OPEN / CLOSE CART
// ==========================
function openCart() {
    cartSidebar.classList.add('active');
    overlay.classList.add('active');
}
function closeCart() {
    cartSidebar.classList.remove('active');
    overlay.classList.remove('active');
}

cartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);

// ==========================
// INCREASE / DECREASE / REMOVE
// ==========================
cartSidebar.addEventListener('click', e => {
    const index = e.target.dataset.index;

    if (e.target.classList.contains('increase')) {
        cart[index].quantity++;
    } else if (e.target.classList.contains('decrease')) {
        cart[index].quantity--;
        if (cart[index].quantity <= 0) cart.splice(index, 1);
    } else if (e.target.classList.contains('remove')) {
        cart.splice(index, 1);
    }

    updateCartUI();
    saveCart();
});

// ==========================
// INITIAL LOAD
// ==========================
updateCartUI();