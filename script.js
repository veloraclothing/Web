
const VELORA_CONTACT_EMAIL = "veloraclothing.admin@gmail.com";
const products = window.VELORA_PRODUCTS || [];

let activeProduct = null;
let selectedColor = null;
let selectedSize = null;
let selectedImageIndex = 0;

const grid = document.getElementById("productGrid");
const modal = document.getElementById("productModal");
const modalImage = document.getElementById("modalImage");

// Create the photo gallery automatically.
let gallery = document.getElementById("modalGallery");

if (modalImage && !gallery) {
    gallery = document.createElement("div");
    gallery.id = "modalGallery";

    gallery.style.display = "flex";
    gallery.style.flexWrap = "wrap";
    gallery.style.gap = "10px";
    gallery.style.marginTop = "12px";
    gallery.style.overflowX = "auto";

    modalImage.insertAdjacentElement("afterend", gallery);
}

function money(price) {
    return price === null || price === undefined || price === ""
        ? "Price on request"
        : "£" + Number(price).toFixed(2);
}

function getColourImages() {
    if (!activeProduct || !selectedColor) return [];

    if (Array.isArray(selectedColor.images) && selectedColor.images.length) {
        return selectedColor.images;
    }

    if (selectedColor.image) {
        return [selectedColor.image];
    }

    return [activeProduct.image];
}

function updateProductImage() {
    if (!activeProduct || !selectedColor || !modalImage) return;

    const images = getColourImages();

    if (!images.length) return;

    selectedImageIndex = Math.min(
        selectedImageIndex,
        images.length - 1
    );

    const image = images[selectedImageIndex];

    modalImage.style.backgroundImage = `url("${image}")`;

    renderImageGallery();
}

function renderImageGallery() {
    if (!gallery) return;

    const images = getColourImages();

    gallery.innerHTML = images.map((image, index) => `
        <button
            type="button"
            class="velora-gallery-thumb"
            data-image-index="${index}"
            aria-label="View product photo ${index + 1}"
            aria-pressed="${selectedImageIndex === index}"
            style="
                width: 65px;
                height: 80px;
                padding: 0;
                overflow: hidden;
                cursor: pointer;
                border: 2px solid ${selectedImageIndex === index ? "#222" : "#ddd"};
                background: #eee;
                flex-shrink: 0;
            ">
            <img
                src="${image}"
                alt="Product photo ${index + 1}"
                style="width:100%;height:100%;object-fit:cover;"
                onerror="this.style.display='none'">
        </button>
    `).join("");

    gallery.querySelectorAll(".velora-gallery-thumb").forEach(button => {
        button.addEventListener("click", () => {
            selectedImageIndex = Number(button.dataset.imageIndex);
            updateProductImage();
        });
    });
}

function renderProducts(filter = "All") {
    const shown = products.filter(
        p => filter === "All" || p.category === filter
    );

    grid.innerHTML = shown.map(p => `
        <article class="product-card"
            data-id="${p.id}"
            tabindex="0"
            role="button"
            aria-label="View ${p.name}">

            <div class="product-photo">
                <img
                    src="${p.image}"
                    alt="${p.name}"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='https://placehold.co/700x900/e7e1d7/39352f?text=Add+your+product+photo'">

                <span class="product-tag">
                    ${p.tag || p.availability || "VELORA"}
                </span>
            </div>

            <div class="product-info">
                <h3>${p.name}</h3>

                <div class="product-meta">
                    <span>${p.category}</span>
                    <span>${money(p.price)}</span>
                </div>

                <div class="product-swatches">
                    ${(p.colours || []).map(c => `
                        <span
                            class="mini-swatch"
                            style="background:${c.hex}"
                            title="${c.name}">
                        </span>
                    `).join("")}
                </div>
            </div>
        </article>
    `).join("");

    grid.querySelectorAll(".product-card").forEach(card => {
        card.addEventListener("click", () => openProduct(card.dataset.id));

        card.addEventListener("keydown", e => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openProduct(card.dataset.id);
            }
        });
    });
}

function openProduct(id) {
    activeProduct = products.find(p => p.id === id);

    if (!activeProduct) return;

    selectedColor = (activeProduct.colours || [])[0] || {
        name: "Not specified",
        hex: "#ddd"
    };

    selectedSize = null;
    selectedImageIndex = 0;

    updateProductImage();

    document.getElementById("modalCategory").textContent =
        activeProduct.category.toUpperCase();

    document.getElementById("modalTitle").textContent =
        activeProduct.name;

    document.getElementById("modalPrice").textContent =
        money(activeProduct.price);

    document.getElementById("modalDescription").textContent =
        activeProduct.description;

    document.getElementById("modalAvailability").textContent =
        activeProduct.availability || "Please enquire for availability";

    renderModalOptions();

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function renderModalOptions() {
    document.getElementById("modalSwatches").innerHTML =
        (activeProduct.colours || []).map((c, i) => `
            <button
                type="button"
                class="swatch ${selectedColor.name === c.name ? "selected" : ""}"
                style="background:${c.hex}"
                aria-label="${c.name}"
                title="${c.name}"
                data-index="${i}">
            </button>
        `).join("");

    document.getElementById("selectedColour").textContent =
        `Selected: ${selectedColor.name}`;

    document.getElementById("modalSizes").innerHTML =
        (activeProduct.sizes || []).map(s => `
            <button
                type="button"
                class="size-choice ${selectedSize === s ? "selected" : ""}"
                data-size="${s}">
                ${s}
            </button>
        `).join("");

    // Colour selection.
    document.querySelectorAll("#modalSwatches .swatch").forEach(button => {
        button.addEventListener("click", () => {
            selectedColor =
                activeProduct.colours[Number(button.dataset.index)];

            selectedImageIndex = 0;

            updateProductImage();
            renderModalOptions();
        });
    });

    // Size selection.
    document.querySelectorAll("#modalSizes .size-choice").forEach(button => {
        button.addEventListener("click", () => {
            selectedSize = button.dataset.size;
            renderModalOptions();
        });
    });
}

function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

document.getElementById("modalClose").addEventListener(
    "click",
    closeModal
);

modal.addEventListener("click", e => {
    if (e.target === modal) closeModal();
});

document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
});

// Product enquiry.
document.getElementById("modalEnquire").addEventListener("click", () => {
    if (!selectedSize) {
        document.getElementById("modalAvailability").textContent =
            "Please select a size to continue.";
        return;
    }

    const msg = `Hello Velora, I'm interested in ${activeProduct.name}. Price shown: ${money(activeProduct.price)}. Colour: ${selectedColor.name}. Size: ${selectedSize}. Availability: ${activeProduct.availability || "Please confirm"}. Please let me know more.`;

    closeModal();

    document.getElementById("subject").value = "Product enquiry";
    document.getElementById("message").value = msg;

    document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
    });
});

// Product category filters.
document.querySelectorAll(".filter").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter").forEach(b =>
            b.classList.remove("active")
        );

        btn.classList.add("active");
        renderProducts(btn.dataset.filter);
    });
});

// Contact form.
document.getElementById("contactForm").addEventListener("submit", e => {
    e.preventDefault();

    const data = new FormData(e.target);

    const body = `Name: ${data.get("name")}
Email: ${data.get("email")}
Enquiry type: ${data.get("subject")}

${data.get("message")}`;

    window.location.href =
        `mailto:${VELORA_CONTACT_EMAIL}?subject=${encodeURIComponent("Velora website enquiry — " + data.get("subject"))}&body=${encodeURIComponent(body)}`;

    document.getElementById("formStatus").textContent =
        "Your email app should open with your enquiry ready to send. Please press Send in your email app.";
});

// Mobile navigation.
document.getElementById("menuToggle").addEventListener("click", () => {
    const nav = document.getElementById("mainNav");
    const open = nav.classList.toggle("open");

    document.getElementById("menuToggle").setAttribute(
        "aria-expanded",
        String(open)
    );
});

document.querySelectorAll("#mainNav a").forEach(a => {
    a.addEventListener("click", () =>
        document.getElementById("mainNav").classList.remove("open")
    );
});

// Current year.
document.getElementById("year").textContent =
    new Date().getFullYear();

// Start website.
renderProducts();
