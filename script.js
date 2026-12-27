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


// VELORA customer reviews — public display is read-only; new reviews remain pending moderation.
const reviewList = document.getElementById("reviewList");
const reviewForm = document.getElementById("reviewForm");
const reviewStatus = document.getElementById("reviewStatus");
let chosenRating = 5;

function escapeReviewText(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[char]);
}
function setReviewRating(value) {
  chosenRating = Number(value);
  document.getElementById("reviewRating").value = String(chosenRating);
  document.querySelectorAll(".rating-star").forEach(button => {
    const active = Number(button.dataset.rating) <= chosenRating;
    button.classList.toggle("selected", active);
    button.setAttribute("aria-pressed", String(Number(button.dataset.rating) === chosenRating));
  });
}
document.querySelectorAll(".rating-star").forEach(button =>
  button.addEventListener("click", () => setReviewRating(button.dataset.rating))
);
setReviewRating(5);

const reviewProduct = document.getElementById("reviewProduct");
products.forEach(product => {
  const option = document.createElement("option");
  option.value = product.id;
  option.textContent = product.name;
  reviewProduct.appendChild(option);
});

function renderReviews(reviews) {
  const list = Array.isArray(reviews) ? reviews : [];
  const average = list.length ? list.reduce((sum, item) => sum + Number(item.rating || 0), 0) / list.length : 0;
  document.getElementById("reviewAverage").textContent = list.length ? average.toFixed(1) : "—";
  document.getElementById("reviewCount").textContent = list.length
    ? `${list.length} published ${list.length === 1 ? "review" : "reviews"}`
    : "No published reviews yet";
  if (!list.length) {
    reviewList.innerHTML = '<p class="review-empty">Be the first to share your VELORA experience.</p>';
    return;
  }
  reviewList.innerHTML = list.map(review => {
    const stars = "★".repeat(Math.max(0, Math.min(5, Number(review.rating) || 0)));
    const date = review.created_at ? new Date(review.created_at).toLocaleDateString("en-GB", {month:"long",year:"numeric"}) : "";
    return `<article class="review-card"><div class="review-card-top"><span class="review-card-stars" aria-label="${Number(review.rating)} out of 5 stars">${stars}</span><time>${escapeReviewText(date)}</time></div><p>${escapeReviewText(review.review)}</p><div class="review-author">${escapeReviewText(review.name)}${review.product_name ? ` <span>· ${escapeReviewText(review.product_name)}</span>` : ""}</div></article>`;
  }).join("");
}
async function loadReviews() {
  try {
    const response = await fetch("/api/reviews", {headers:{"Accept":"application/json"}});
    if (!response.ok) throw new Error("Reviews service is not configured yet.");
    const data = await response.json();
    renderReviews(data.reviews || []);
  } catch (error) {
    reviewList.innerHTML = '<p class="review-empty">Reviews are temporarily unavailable. Please check back soon.</p>';
  }
}
reviewForm.addEventListener("submit", async event => {
  event.preventDefault();
  const submit = reviewForm.querySelector('button[type="submit"]');
  const data = new FormData(reviewForm);
  const payload = {
    name: String(data.get("name") || "").trim(),
    product_name: products.find(product => product.id === String(data.get("product") || ""))?.name || "",
    rating: chosenRating,
    review: String(data.get("review") || "").trim()
  };
  if (!payload.name || !payload.review) return;
  submit.disabled = true;
  reviewStatus.textContent = "Submitting your review…";
  try {
    const response = await fetch("/api/reviews", {
      method:"POST",
      headers:{"Content-Type":"application/json","Accept":"application/json"},
      body:JSON.stringify(payload)
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || "We couldn't submit your review. Please try again.");
    reviewForm.reset();
    setReviewRating(5);
    reviewStatus.textContent = "Thank you. Your review has been received and is awaiting approval before it appears on the website.";
  } catch (error) {
    reviewStatus.textContent = error.message.includes("Failed to fetch")
      ? "Review submissions are not connected yet. Please contact us while we finish setup."
      : error.message;
  } finally {
    submit.disabled = false;
  }
});
loadReviews();
