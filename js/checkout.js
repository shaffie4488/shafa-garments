const form = document.getElementById("checkout-form");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

const customer={

name:document.getElementById("name").value,

email:document.getElementById("email").value,

phone:document.getElementById("phone").value,

address:document.getElementById("address").value,

payment:document.getElementById("payment").value

};

localStorage.setItem("customer",JSON.stringify(customer));

window.location.href="invoice.html";

});

}