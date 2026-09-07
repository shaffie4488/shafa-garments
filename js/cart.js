// ================= ADD TO CART =================

function addToCart(name, price, image) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({
    name: name,
    price: price,
    image: image,
    quantity: 1
});

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert(name + " added to cart successfully!");
}

// ================= UPDATE CART COUNT =================

function updateCartCount() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let count = document.getElementById("cart-count");

    if (count) {
        count.innerHTML = cart.length;
    }
}

// ================= DISPLAY CART =================

function displayCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let cartItems = document.getElementById("cart-items");

    let total = 0;

    if (!cartItems) return;

    if (cart.length === 0) {

        cartItems.innerHTML = "<h2>Your cart is empty.</h2>";

        let totalSpan = document.getElementById("cart-total");

        if (totalSpan) totalSpan.innerHTML = "0";

        return;
    }

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {

    total += item.price * item.quantity;

        cartItems.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}" alt="${item.name}">

            <div class="cart-info">

                <h3>${item.name}</h3>

                <p>₹${item.price}</p>

<div class="quantity">

<button onclick="decreaseQuantity(${index})">-</button>

<span>${item.quantity}</span>

<button onclick="increaseQuantity(${index})">+</button>

</div>
            <button onclick="removeItem(${index})">
                Remove
            </button>

        </div>

        `;

    });

    document.getElementById("cart-total").innerHTML = total;

}
function applyCoupon(){

    let coupon = document.getElementById("coupon").value;

    let total = parseFloat(document.getElementById("cart-total").innerHTML);

    let discount = 0;

    if(coupon === "SHAFA10"){

        discount = total * 0.10;

    }

    else if(coupon === "SHAFA20"){

        discount = total * 0.20;

    }

    else{

        alert("Invalid Coupon Code");

        return;

    }

    document.getElementById("discount").innerHTML = discount.toFixed(2);

    document.getElementById("cart-total").innerHTML =
    (total-discount).toFixed(2);

}

// ================= REMOVE ITEM =================

function removeItem(index){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index,1);

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    displayCart();

}
function increaseQuantity(index){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart[index].quantity++;

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

}

function decreaseQuantity(index){

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if(cart[index].quantity > 1){

        cart[index].quantity--;

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

}

// ================= LOAD PAGE =================

updateCartCount();

displayCart();