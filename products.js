/*
  VELORA PRODUCT LIST — THIS IS THE MAIN FILE YOU WILL EDIT.

  To add a product:
  1. Copy one whole product block (from { to }, including the comma if needed).
  2. Paste it underneath the others.
  3. Change the id, name, category, price, description, image, colours and sizes.
  4. Save the file and refresh your website.

  IMAGE TIP:
  Put your photo inside images/products/
  Example: images/products/black-hoodie-front.jpg
  Then write that exact path in the image field below.

  PRICE:
  Use a number such as 45.00. Use null if you want the website to say "Price on request".

  AVAILABILITY options: "Available", "Limited availability", "Sold out", "Coming soon"
*/
window.VELORA_PRODUCTS = [
  {
    id: "essential-hoodie",
    name: "The Essential Hoodie",
    category: "Hoodies",
    price: null,
    description: "Add your hoodie description here. Include fabric, fit and care details.",
    image: "images/products/ADD-YOUR-HOODIE-PHOTO.jpg",
    tag: "CORE PIECE",
    availability: "Available",
    colours: [
      { name: "Black", hex: "#202020" },
      { name: "Oat", hex: "#d6cbbb" },
      { name: "Stone", hex: "#aaa69e" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"]
  },
  {
    id: "everyday-tee",
    name: "The Everyday Tee",
    category: "T-shirts",
    price: null,
    description: "Add your T-shirt description here. Include fabric, fit and care details.",
    image: "images/products/ADD-YOUR-T-SHIRT-PHOTO.jpg",
    tag: "NEW ARRIVAL",
    availability: "Available",
    colours: [
      { name: "White", hex: "#f5f3ed" },
      { name: "Black", hex: "#191919" },
      { name: "Sand", hex: "#c9bba7" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"]
  },
  {
    id: "form-tracksuit",
    name: "The Form Tracksuit",
    category: "Tracksuits",
    price: null,
    description: "Add your tracksuit description here. Include fabric, fit and care details.",
    image: "images/products/ADD-YOUR-TRACKSUIT-PHOTO.jpg",
    tag: "THE SET",
    availability: "Available",
    colours: [
      { name: "Black", hex: "#191919" },
      { name: "Marl Grey", hex: "#898989" },
      { name: "Oat", hex: "#d6cbbb" }
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"]
  },
  {
    id: "studio-layer",
    name: "The Studio Layer",
    category: "Other",
    price: null,
    description: "Add a description for this item here.",
    image: "images/products/ADD-YOUR-OTHER-PRODUCT-PHOTO.jpg",
    tag: "COMING SOON",
    availability: "Coming soon",
    colours: [
      { name: "Charcoal", hex: "#44413e" },
      { name: "Ecru", hex: "#e4ddcf" }
    ],
    sizes: ["S", "M", "L", "XL"]
  }
];
