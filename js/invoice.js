// Customer Details

let customer = JSON.parse(localStorage.getItem("customer"));

if(customer){

document.getElementById("customer-name").innerHTML = customer.name;

document.getElementById("customer-email").innerHTML = customer.email;

document.getElementById("customer-phone").innerHTML = customer.phone;

document.getElementById("customer-address").innerHTML = customer.address;

document.getElementById("payment-method").innerHTML = customer.payment;

}

// Cart Items

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let invoiceItems = document.getElementById("invoice-items");

let total = 0;

cart.forEach(item=>{

total += item.price * item.quantity;

invoiceItems.innerHTML += `

<div class="invoice-item">

<span>${item.name} × ${item.quantity}</span>

<span>₹${item.price * item.quantity}</span>

</div>

`;

});

document.getElementById("invoice-total").innerHTML = total;