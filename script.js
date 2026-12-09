const products = [
  {id:1,name:"Urban Runner",category:"Sports",price:1999,icon:"👟"},
  {id:2,name:"Classic Street",category:"Casual",price:1499,icon:"🥾"},
  {id:3,name:"Golden Step",category:"Premium",price:2499,icon:"👞"},
  {id:4,name:"Everyday Flex",category:"Casual",price:1299,icon:"👟"},
  {id:5,name:"Active Pro",category:"Sports",price:2199,icon:"🏃"},
  {id:6,name:"Formal Edge",category:"Formal",price:1899,icon:"👞"}
];

let cart = [];
const grid = document.getElementById("product-grid");
const cartPanel = document.getElementById("cart-panel");
const overlay = document.getElementById("overlay");

function renderProducts(){
  grid.innerHTML = products.map(p => `
    <article class="product-card">
      <div class="product-art" aria-hidden="true">${p.icon}</div>
      <h3>${p.name}</h3>
      <p class="category">${p.category}</p>
      <div class="product-bottom">
        <span class="price">₹${p.price.toLocaleString("en-IN")}</span>
        <button class="add-button" onclick="addToCart(${p.id})">ADD TO CART</button>
      </div>
    </article>`).join("");
}
function addToCart(id){
  const item = cart.find(x => x.id === id);
  if(item) item.qty++; else cart.push({...products.find(p => p.id === id),qty:1});
  renderCart();
}
function removeFromCart(id){cart=cart.filter(x=>x.id!==id);renderCart()}
function renderCart(){
  const count=cart.reduce((sum,x)=>sum+x.qty,0);
  const total=cart.reduce((sum,x)=>sum+x.price*x.qty,0);
  document.getElementById("cart-count").textContent=count;
  document.getElementById("cart-total").textContent="₹"+total.toLocaleString("en-IN");
  document.getElementById("cart-items").innerHTML=cart.length?cart.map(x=>`
    <div class="cart-row"><div><strong>${x.name}</strong><small>₹${x.price.toLocaleString("en-IN")} × ${x.qty}</small></div>
    <button class="remove-button" onclick="removeFromCart(${x.id})">Remove</button></div>`).join(""):'<p class="empty-cart">Your cart is empty.</p>';
}
function toggleCart(show){cartPanel.classList.toggle("open",show);overlay.classList.toggle("show",show)}
document.getElementById("cart-toggle").addEventListener("click",()=>toggleCart(true));
document.getElementById("cart-close").addEventListener("click",()=>toggleCart(false));
overlay.addEventListener("click",()=>toggleCart(false));
document.getElementById("checkout").addEventListener("click",()=>{
  if(!cart.length){alert("Your cart is empty.");return;}
  const lines=cart.map(x=>`${x.name} x ${x.qty} - ₹${x.price*x.qty}`).join("\n");
  const total=cart.reduce((s,x)=>s+x.price*x.qty,0);
  const message=encodeURIComponent(`Hello MEN'S SHOES! I want to order:\n${lines}\nTotal: ₹${total}`);
  // Replace the number below with your shop's WhatsApp number, including country code.
  window.open(`https://wa.me/91XXXXXXXXXX?text=${message}`,"_blank");
});
renderProducts();
renderCart();
