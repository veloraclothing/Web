const VELORA_CONTACT_EMAIL = "veloraclothing.admin@gmail.com";
const products = window.VELORA_PRODUCTS || [];
let activeProduct=null,selectedColor=null,selectedSize=null;
const grid=document.getElementById("productGrid"),modal=document.getElementById("productModal");
function money(price){return price===null||price===undefined||price===""?"Price on request":"£"+Number(price).toFixed(2)}
function imageFallback(img){img.onerror=()=>{img.onerror=null;img.src="https://placehold.co/700x900/e7e1d7/39352f?text=Add+your+product+photo"}}
function renderProducts(filter="All"){
 const shown=products.filter(p=>filter==="All"||p.category===filter);
 grid.innerHTML=shown.map(p=>`<article class="product-card" data-id="${p.id}" tabindex="0" role="button" aria-label="View ${p.name}"><div class="product-photo"><img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.src='https://placehold.co/700x900/e7e1d7/39352f?text=Add+your+product+photo'"><span class="product-tag">${p.tag||p.availability||"VELORA"}</span></div><div class="product-info"><h3>${p.name}</h3><div class="product-meta"><span>${p.category}</span><span>${money(p.price)}</span></div><div class="product-swatches">${(p.colours||[]).map(c=>`<span class="mini-swatch" style="background:${c.hex}" title="${c.name}"></span>`).join("")}</div></div></article>`).join("");
 grid.querySelectorAll(".product-card").forEach(card=>{card.addEventListener("click",()=>openProduct(card.dataset.id));card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openProduct(card.dataset.id)}})});
}
function openProduct(id){
 activeProduct=products.find(p=>p.id===id);selectedColor=(activeProduct.colours||[])[0]||{name:"Not specified",hex:"#ddd"};selectedSize=null;
 document.getElementById("modalImage").style.backgroundImage=`url("${activeProduct.image}")`;
 document.getElementById("modalCategory").textContent=activeProduct.category.toUpperCase();
 document.getElementById("modalTitle").textContent=activeProduct.name;
 document.getElementById("modalPrice").textContent=money(activeProduct.price);
 document.getElementById("modalDescription").textContent=activeProduct.description;
 document.getElementById("modalAvailability").textContent=activeProduct.availability||"Please enquire for availability";
 renderModalOptions();modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
}
function renderModalOptions(){
 document.getElementById("modalSwatches").innerHTML=(activeProduct.colours||[]).map((c,i)=>`<button class="swatch ${selectedColor.name===c.name?"selected":""}" style="background:${c.hex}" aria-label="${c.name}" title="${c.name}" data-index="${i}"></button>`).join("");
 document.getElementById("selectedColour").textContent=`Selected: ${selectedColor.name}`;
 document.getElementById("modalSizes").innerHTML=(activeProduct.sizes||[]).map(s=>`<button class="size-choice ${selectedSize===s?"selected":""}" data-size="${s}">${s}</button>`).join("");
 document.querySelectorAll(".swatch").forEach(b=>b.addEventListener("click",()=>{selectedColor=activeProduct.colours[Number(b.dataset.index)];renderModalOptions()}));
 document.querySelectorAll(".size-choice").forEach(b=>b.addEventListener("click",()=>{selectedSize=b.dataset.size;renderModalOptions()}));
}
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow=""}
document.getElementById("modalClose").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
document.getElementById("modalEnquire").addEventListener("click",()=>{
 if(!selectedSize){document.getElementById("modalAvailability").textContent="Please select a size to continue.";return}
 const msg=`Hello Velora, I'm interested in ${activeProduct.name}. Price shown: ${money(activeProduct.price)}. Colour: ${selectedColor.name}. Size: ${selectedSize}. Availability: ${activeProduct.availability||"Please confirm"}. Please let me know more.`;
 closeModal();document.getElementById("subject").value="Product enquiry";document.getElementById("message").value=msg;document.getElementById("contact").scrollIntoView({behavior:"smooth"});
});
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");renderProducts(btn.dataset.filter)}));
document.getElementById("contactForm").addEventListener("submit",e=>{
 e.preventDefault();const data=new FormData(e.target),body=`Name: ${data.get("name")}\nEmail: ${data.get("email")}\nEnquiry type: ${data.get("subject")}\n\n${data.get("message")}`;
 window.location.href=`mailto:${VELORA_CONTACT_EMAIL}?subject=${encodeURIComponent("Velora website enquiry — "+data.get("subject"))}&body=${encodeURIComponent(body)}`;
 document.getElementById("formStatus").textContent="Your email app should open with your enquiry ready to send. Please press Send in your email app.";
});
document.getElementById("menuToggle").addEventListener("click",()=>{const nav=document.getElementById("mainNav"),open=nav.classList.toggle("open");document.getElementById("menuToggle").setAttribute("aria-expanded",String(open))});
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();
