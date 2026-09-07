// ===========================
// PRODUCT SEARCH
// ===========================

const searchInput = document.getElementById("searchInput");

if(searchInput){

searchInput.addEventListener("keyup", function(){

const value = this.value.toLowerCase();

const products = document.querySelectorAll(".product");

products.forEach(function(product){

const text = product.innerText.toLowerCase();

if(text.includes(value)){

product.style.display="block";

}

else{

product.style.display="none";

}

});

});

}