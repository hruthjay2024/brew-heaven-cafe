let cart = JSON.parse(localStorage.getItem("cart")) || [];

function toggleMenu(){
const nav=document.getElementById("nav-links");
nav.style.display=nav.style.display==="flex"?"none":"flex";
}

function addToCart(name,price){
cart.push({name,price});
localStorage.setItem("cart",JSON.stringify(cart));
updateCartCount();
alert(name+" added to cart!");
}

function updateCartCount(){
let count=document.querySelectorAll("#cart-count");
count.forEach(el=>el.innerText=cart.length);
}

function displayCart(){
updateCartCount();
let cartItems=document.getElementById("cart-items");
let total=0;
cartItems.innerHTML="";

cart.forEach(item=>{
total+=item.price;
cartItems.innerHTML+=`<p>${item.name} - ₹${item.price}</p>`;
});

document.getElementById("total-price").innerText="Total: ₹"+total;
}

function checkout(){
alert("Order placed successfully!");
cart=[];
localStorage.removeItem("cart");
displayCart();
}

updateCartCount();