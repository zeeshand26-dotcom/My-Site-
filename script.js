const CART_KEY = "alHafeezCart";

function getCart(){
    try{
    return JSON.parse(localStorage.getItem(CART_KEY))||[]
}
catch(e){
    return []
}

}

function saveCart(cart){
    localStorage.setItem(CART_KEY,JSON.stringify(cart));
updateCartCount()
}

function updateCartCount(){
    const count=getCart().reduce((sum,item)=>sum+item.qty,0);

  document.querySelectorAll(".cart-count").forEach(el=>el.textContent=count);
}

function addToCart(name,price){
    const cart=getCart();
const found=cart.find(item=>item.name===name);

  if(found)found.qty++;
else cart.push({
    name,price:Number(price),qty:1
}
);

  saveCart(cart);
alert(name+" added to cart!");
}

function removeFromCart(name){
    saveCart(getCart().filter(item=>item.name!==name));
renderCart()
}

function changeQty(name,amount){
    const cart=getCart();
const item=cart.find(x=>x.name===name);

  if(item){
    item.qty+=amount;
if(item.qty<1)return removeFromCart(name)
}

  saveCart(cart);
renderCart();
}

function money(n){
    return "Rs. "+Number(n).toLocaleString("en-PK")
}

function renderCart(){
    const list=document.getElementById("cart-items");
if(!list)return;

  const cart=getCart();
let total=0;

  if(!cart.length){
    list.innerHTML="<p>Your cart is empty. Please add some delicious food.</p>";
}

  else{
    list.innerHTML=cart.map(item=>{
    total+=item.price*item.qty;

    return `<div class="cart-item"><div><strong>${
    item.name
}
</strong><br>${
    money(item.price)
}
 × ${
    item.qty
}
</div><div><button onclick="changeQty('${
    item.name.replace(/'/g,"\\'")
}
',-1)">−</button> <button onclick="changeQty('${
    item.name.replace(/'/g,"\\'")
}
',1)">+</button> <button onclick="removeFromCart('${
    item.name.replace(/'/g,"\\'")
}
')">Remove</button></div><strong>${
    money(item.price*item.qty)
}
</strong></div>`;
}
).join("");
}

  const totalEl=document.getElementById("cart-total");
if(totalEl)totalEl.textContent=money(total);

  const hidden=document.getElementById("order-details");
if(hidden)hidden.value=cart.map(x=>`${
    x.name
}
 | Qty: ${
    x.qty
}
 | Rs. ${
    x.price*x.qty
}
`).join("\n")+"\nTotal: "+money(total);

  const totalInput=document.getElementById("order-total");
if(totalInput)totalInput.value=money(total);

  updateCartCount();
}

function searchMenu(){
    const field=document.getElementById("menu-search");
if(!field)return;

  const q=field.value.toLowerCase();

  document.querySelectorAll(".food-card").forEach(card=>card.style.display=card.innerText.toLowerCase().includes(q)?"":"none");
}

document.addEventListener("DOMContentLoaded",()=>{
    updateCartCount();
renderCart();

  const slides=document.querySelectorAll(".slide");
let current=0;

  if(slides.length>1){
    setInterval(()=>{
    slides[current].classList.remove("active");
current=(current+1)%slides.length;
slides[current].classList.add("active")
}
,3500)
}

  const checkout=document.getElementById("checkout-form");

  if(checkout){
    checkout.addEventListener("submit",e=>{
    if(!getCart().length){
    e.preventDefault();
alert("Your cart is empty. Add food items first.");
return
}

    const details=document.getElementById("order-details");

    if(details)details.value=getCart().map(x=>`${
    x.name
}
 | Qty: ${
    x.qty
}
 | Rs. ${
    x.price*x.qty
}
`).join("\n")+"\nTotal: "+money(getCart().reduce((s,x)=>s+x.price*x.qty,0));
}
)
}

}
);
