// ===== Scroll Progress Bar =====
window.onscroll = function() { myFunction(); };

function myFunction() {
  var winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  var height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  var scrolled = (winScroll / height) * 100;
  document.getElementById("myBar").style.width = scrolled + "%";
}


// ===== Cart System =====
let body = document.querySelector('body');
let cartIcon = document.querySelector('.cart-icon');
let closeCart = document.querySelector('.close');
let addToCartSection = document.querySelector('.add-to-cart'); // floating button
let addCartButtons = document.querySelectorAll('.addCart');
let listCart = document.querySelector('.listCart');
let cart = [];


// ===== Load Cart from localStorage =====
window.addEventListener('load', () => {
  let saved = localStorage.getItem('cart');
  if (saved) {
    cart = JSON.parse(saved);
    updateCartUI();
  }
});


// ===== Toggle Cart (Open/Close) =====
cartIcon.addEventListener('click', () => {
  body.classList.toggle('showCart');

  if (body.classList.contains('showCart')) {
    addToCartSection.classList.add('hide');
    setTimeout(() => addToCartSection.style.display = 'none', 500);
  }
});

closeCart.addEventListener('click', () => {
  body.classList.remove('showCart');
  addToCartSection.style.display = 'flex';
  addToCartSection.classList.remove('hide');
});


// ===== Get Product Data =====
function getProductData(button) {
  let item = button.closest('.item');
  let name = item.querySelector('h2').innerText;
  let price = item.querySelector('.price').innerText.replace('₱', '').trim();
  let imgSrc = item.querySelector('img').src;
  return { name, price: parseFloat(price), imgSrc, quantity: 1 };
}


// ===== Add to Cart =====
addCartButtons.forEach(button => {
  button.addEventListener('click', () => {
    let product = getProductData(button);

    // Check if product already in cart
    let existing = cart.find(item => item.name === product.name);
    if (existing) {
      existing.quantity++;
    } else {
      cart.push(product);
    }

    updateCartUI();
    body.classList.add('showCart');
    addToCartSection.classList.add('hide');
    setTimeout(() => addToCartSection.style.display = 'none', 500);
  });
});


// ===== Update Cart Display =====
function updateCartUI() {
  listCart.innerHTML = '';

  cart.forEach(item => {
    let newItem = document.createElement('div');
    newItem.classList.add('item');
    newItem.innerHTML = `
      <div class="image"><img src="${item.imgSrc}" alt="${item.name}"></div>
      <div class="name">${item.name}</div>
      <div class="totalPrice">₱${(item.price * item.quantity).toFixed(2)}</div>
      <div class="quantity">
        <span class="minus">-</span>
        <span>${item.quantity}</span>
        <span class="plus">+</span>
      </div>
    `;
    listCart.appendChild(newItem);
  });

  updateCartIcon();
  saveCart();
  addQuantityEvents();
}


// ===== Quantity Button Events =====
function addQuantityEvents() {
  let plusButtons = document.querySelectorAll('.plus');
  let minusButtons = document.querySelectorAll('.minus');

  plusButtons.forEach(btn => {
    btn.addEventListener('click', e => {
      let name = e.target.closest('.item').querySelector('.name').innerText;
      let product = cart.find(i => i.name === name);
      product.quantity++;
      updateCartUI();
    });
  });

  minusButtons.forEach(btn => {
    btn.addEventListener('click', e => {
      let name = e.target.closest('.item').querySelector('.name').innerText;
      let product = cart.find(i => i.name === name);
      if (product.quantity > 1) {
        product.quantity--;
      } else {
        cart = cart.filter(i => i.name !== name);
      }
      updateCartUI();
    });
  });
}


// ===== Update Cart Counter on Icon =====
function updateCartIcon() {
  let totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
  let counter = cartIcon.querySelector('span');

  if (!counter) {
    counter = document.createElement('span');
    cartIcon.appendChild(counter);
  }

  counter.innerText = totalQty;
}


// ===== Save Cart to localStorage =====
function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}


// ===== Optional: Floating Button Click Hide =====
addToCartSection.addEventListener('click', function() {
  this.classList.add('hide');
  setTimeout(() => this.style.display = 'none', 500);
});


// Receipt Elements
let receiptOverlay = document.querySelector('.receipt-overlay');
let receiptItems = document.querySelector('.receipt-items');
let receiptTotal = document.querySelector('.receipt-total');
let closeReceiptBtn = document.querySelector('.close-receipt');

// CHECK OUT button
let checkOutBtn = document.querySelector('.checkOut');

checkOutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // Clear previous items
    receiptItems.innerHTML = '';

    let totalPrice = 0;

    cart.forEach(item => {
        let itemDiv = document.createElement('div');
        itemDiv.innerHTML = `
            <span>${item.name} x ${item.quantity}</span>
            <span>₱${(item.price * item.quantity).toFixed(2)}</span>
        `;
        receiptItems.appendChild(itemDiv);

        totalPrice += item.price * item.quantity;
    });

    receiptTotal.innerText = `Total: ₱${totalPrice.toFixed(2)}`;

    // Show receipt overlay
    receiptOverlay.classList.remove('hide');
});

// Close receipt
closeReceiptBtn.addEventListener('click', () => {
    receiptOverlay.classList.add('hide');
});


const hamburger = document.querySelector('.hamburger');
const navmenu = document.querySelector('.navmenu');

hamburger.addEventListener('click', () => {
    navmenu.classList.toggle('active');
});