
/*
==================================================
       VELORA CLOTHING — PRODUCT LIST
             Everyday, elevated.
==================================================

THIS IS THE MAIN FILE YOU EDIT TO MANAGE PRODUCTS.

HOW TO ADD A PRODUCT:
1. Copy one complete product block.
2. Paste it before the final ]; 
3. Change the product details.
4. Add your photographs to images/products/
5. Save and upload to GitHub.

IMAGE FOLDER:
All product photographs go inside:
images/products/

IMPORTANT:
Use the exact image filenames written below.

PRICE:
Use a number, e.g. 45.00
Use null for "Price on request".

AVAILABILITY:
"Available"
"Limited availability"
"Sold out"
"Coming soon"

MULTIPLE COLOURS:
Each colour can have its own photographs.

MULTIPLE IMAGES:
Add as many photographs as you need to the images
array for each colour.

NOTE:
Your current website script displays one image at a
time. The first image for each colour is used as the
main image. Displaying a gallery of all images will
require a further update to script.js and the website
layout.
==================================================
*/

window.VELORA_PRODUCTS = [

  // ================================================
  // PRODUCT 1 — VELORA CORE TEE
  // ================================================

  {
    id: "core-tee",
    name: "Velora Core Tee",
    category: "T-Shirts",
    price: 17.99,

    description: "Premium everyday tee. Add your fabric, fit and care details.",

    tag: "CORE PIECE",
    availability: "Available",

    // MAIN PRODUCT IMAGE
    image: "images/products/Sand.PNG",

    colours: [

      {
        name: "Black",
        hex: "#202020",

        // Add as many images as you like.
        images: [
          "images/products/Black.PNG",
        
        ]
      },

      {
        name: "Grey",
        hex: "#CFCFCF",

        images: [
          "images/products/Grey.PNG",
      
        ]
      },

      {
        name: "Maroon",
        hex: "#800020",

        images: [
          "images/products/Maroon.PNG",
          
        ]
      },
                {
        name: "Midnight Blue",
        hex: "#191970",

        // Add as many images as you like.
        images: [
          "images/products/Mightnight Blue",
        
        ]
      },
                {
        name: "Navy",
        hex: "#1B2A41",

        // Add as many images as you like.
        images: [
          "images/products/Navy.PNG",
        
        ]
      },
                {
        name: "Red",
        hex: "#B22222",

        // Add as many images as you like.
        images: [
          "images/products/Red.PNG",
        
        ]
      },
                {
        name: "White",
        hex: "#FFFFFF",

        // Add as many images as you like.
        images: [
          "images/products/White.PNG",
        
        ]
      },
                {
        name: "Sand",
        hex: "#C9BBA7",

        // Add as many images as you like.
        images: [
          "images/products/Sand.PNG",
        
        ]
      },

    ],

    sizes: ["XS", "S", "M", "L", "XL", "XXL"]
  },


  // ================================================
  // PRODUCT 2 — THE EVERYDAY TEE
  // ================================================

  {
    id: "everyday-tee",
    name: "The Everyday Tee",
    category: "T-Shirts",
    price: null,

    description: "Add your T-shirt description here. Include fabric, fit and care details.",

    tag: "NEW ARRIVAL",
    availability: "Available",

    image: "images/products/everyday-tee-white-front.jpg",

    colours: [

      {
        name: "White",
        hex: "#f5f3ed",

        images: [
          "images/products/everyday-tee-white-front.jpg",
          "images/products/everyday-tee-white-back.jpg"
        ]
      },

      {
        name: "Black",
        hex: "#191919",

        images: [
          "images/products/everyday-tee-black-front.jpg",
          "images/products/everyday-tee-black-back.jpg"
        ]
      },

      {
        name: "Sand",
        hex: "#c9bba7",

        images: [
          "images/products/everyday-tee-sand-front.jpg",
          "images/products/everyday-tee-sand-back.jpg"
        ]
      }

    ],

    sizes: ["XS", "S", "M", "L", "XL", "XXL"]
  },


  // ================================================
  // PRODUCT 3 — THE FORM TRACKSUIT
  // ================================================

  {
    id: "form-tracksuit",
    name: "The Form Tracksuit",
    category: "Tracksuits",
    price: null,

    description: "Add your tracksuit description here. Include fabric, fit and care details.",

    tag: "THE SET",
    availability: "Available",

    image: "images/products/form-tracksuit-black-front.jpg",

    colours: [

      {
        name: "Black",
        hex: "#191919",

        images: [
          "images/products/form-tracksuit-black-front.jpg",
          "images/products/form-tracksuit-black-back.jpg",
          "images/products/form-tracksuit-black-detail.jpg"
        ]
      },

      {
        name: "Marl Grey",
        hex: "#898989",

        images: [
          "images/products/form-tracksuit-grey-front.jpg",
          "images/products/form-tracksuit-grey-back.jpg"
        ]
      },

      {
        name: "Oat",
        hex: "#d6cbbb",

        images: [
          "images/products/form-tracksuit-oat-front.jpg",
          "images/products/form-tracksuit-oat-back.jpg"
        ]
      }

    ],

    sizes: ["XS", "S", "M", "L", "XL", "XXL"]
  },


  // ================================================
  // PRODUCT 4 — THE STUDIO LAYER
  // ================================================

  {
    id: "studio-layer",
    name: "The Studio Layer",
    category: "Other",
    price: null,

    description: "Add a description for this item here.",

    tag: "COMING SOON",
    availability: "Coming soon",

    image: "images/products/studio-layer-charcoal-front.jpg",

    colours: [

      {
        name: "Charcoal",
        hex: "#44413e",

        images: [
          "images/products/studio-layer-charcoal-front.jpg",
          "images/products/studio-layer-charcoal-back.jpg"
        ]
      },

      {
        name: "Ecru",
        hex: "#e4ddcf",

        images: [
          "images/products/studio-layer-ecru-front.jpg",
          "images/products/studio-layer-ecru-back.jpg"
        ]
      }

    ],

    sizes: ["S", "M", "L", "XL"]
  }

];
