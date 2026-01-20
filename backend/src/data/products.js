const products = [
  {
    name: "Black Nike Bag",
    brand: "Nike",
    priceCents: 60000,
    image: "/images/products/bag.avif",
    category: "Accessories",
    size: ["M", "L"],
    ratings: {
      starts: 4.5,
      counts: 154
    },
    keywords: [
      "bag",
      "shoulder bag",
      "backpack"
    ],
    instock: true
  },
  {
    name: "Black Nike Bag",
    brand: "Nike",
    priceCents: 79999,
    image: "/images/products/bag1.avif",
    category: "Accessories",
    size: ["M", "L"],
    ratings: {
      starts: 4.0,
      counts: 254
    },
    keywords: [
      "bag",
      "shoulder bag",
      "backpack"
    ],
    instock: true
  },
  {
    name: "Blue Nike Bag",
    brand: "Nike",
    priceCents: 79999,
    image: "/images/products/bag2.avif",
    category: "Accessories",
    size: ["M", "L"],
    ratings: {
      starts: 4.0,
      counts: 254
    },
    keywords: [
      "bag",
      "shoulder bag",
      "backpack"
    ],
    instock: true
  },
  {
    name: "Small Black Nike Bag",
    brand: "Nike",
    priceCents: 44999,
    image: "/images/products/bag4.avif",
    category: "Accessories",
    size: ["XS", "S"],
    ratings: {
      starts: 3.0,
      counts: 34
    },
    keywords: [
      "bag",
      "shoulder bag",
      "backpack",
      "kids"
    ],
    instock: true
  },
  {
    name: "Blue Nike Bag",
    brand: "Nike",
    priceCents: 64999,
    image: "/images/products/bag6.avif",
    category: "Accessories",
    size: ["M", "S"],
    ratings: {
      starts: 3.5,
      counts: 121
    },
    keywords: [
      "bag",
      "shoulder bag",
      "backpack",
      "boys"
    ],
    instock: true
  },
  {
    name: "Gray Nike Hand-Bag",
    brand: "Nike",
    priceCents: 69999,
    image: "/images/products/bagg5.avif",
    category: "Accessories",
    size: ["S", "M"],
    ratings: {
      starts: 2.5,
      counts: 61
    },
    keywords: [
      "bag",
      "shoulder bag",
      "handbag",
      "women"
    ],
    instock: true
  },
  {
    name: "Graphic Black T-shirt",
    brand: "Soho",
    priceCents: 29999,
    image: "/images/products/gragphic-shirt.avif",
    category: "Men",
    size: ["S", "M", "L", "XL"],
    ratings: {
      starts: 2.0,
      counts: 34
    },
    keywords: [
      "t-shirt",
      "black",
      "Men",
      "casual"
    ],
    instock: true
  },
  {
    name: "Black Hat",
    brand: "Nike",
    priceCents: 39999,
    image: "/images/products/hat.avif",
    category: "Accessories",
    size: ["S", "M"],
    ratings: {
      starts: 4.0,
      counts: 214
    },
    keywords: [
      "hat",
      "black",
      "Men"
    ],
    instock: true
  },
  {
    name: "Red jacket",
    brand: "Nike",
    priceCents: 70000,
    image: "/images/products/kids.avif",
    category: "Kids",
    size: ["S", "XS", "M"],
    ratings: {
      starts: 2.0,
      counts: 52
    },
    keywords: [
      "jacket",
      "red",
      "kids"
    ],
    instock: true
  },
  {
    name: "Red Hat",
    brand: "Nike",
    priceCents: 20000,
    image: "/images/products/kids1.avif",
    category: "Accessories",
    size: ["S", "XS"],
    ratings: {
      starts: 2.5,
      counts: 85
    },
    keywords: [
      "hat",
      "red",
      "kids"
    ],
    instock: true
  },
  {
    name: "Kids Yellow T-shirt",
    brand: "Nike",
    priceCents: 40000,
    image: "/images/products/kids2.avif",
    category: "Kids",
    size: ["S", "XS"],
    ratings: {
      starts: 4.5,
      counts: 285
    },
    keywords: [
      "t-shirt",
      "yellow",
      "kids",
      "basketball"
    ],
    instock: true
  },
  {
    name: "Sports shorts",
    brand: "Nike",
    priceCents: 54000,
    image: "/images/products/kids3.avif",
    category: "Kids",
    size: ["S", "XS"],
    ratings: {
      starts: 4.5,
      counts: 285
    },
    keywords: [
      "shorts",
      "red",
      "kids",
      "basketball",
      "sports"
    ],
    instock: true
  },
  {
    name: "White t-shirt",
    brand: "Nike",
    priceCents: 64000,
    image: "/images/products/kids4.avif",
    category: "Kids",
    size: ["S", "XS"],
    ratings: {
      starts: 1.5,
      counts: 21
    },
    keywords: [
      "shorts",
      "white",
      "kids",
      "casual"
    ],
    instock: true
  },
  {
    name: "Tracksuits",
    brand: "Nike",
    priceCents: 124000,
    image: "/images/products/kids5.avif",
    category: "kids",
    size: ["S", "XS"],
    ratings: {
      starts: 4.5,
      counts: 432
    },
    keywords: [
      "trackpant",
      "tracksuit",
      "black",
      "kids"
    ],
    instock: true
  },
  {
    name: "Black $ White Sneakers",
    brand: "Batu",
    priceCents: 32000,
    image: "/images/products/mean-sneakers2.avif",
    category: "Men",
    size: ["6","7", "8", "9"],
    ratings: {
      starts: 1.0,
      counts: 11
    },
    keywords: [
      "shoes",
      "men",
      "sneakers"
    ],
    instock: true
  },
  {
    name: "Black $ White Sneakers",
    brand: "Batu",
    priceCents: 32000,
    image: "/images/products/mean-sneakes3.avif",
    category: "Men",
    size: ["5","7", "8", "9"],
    ratings: {
      starts: 0.0,
      counts: 1
    },
    keywords: [
      "shoes",
      "men",
      "sneakers"
    ],
    instock: true
  },
  {
    name: "Mean Sport",
    brand: "Manato",
    priceCents: 38000,
    image: "/images/products/mean-sports-shirt1.avif",
    category: "Men",
    size: ["M","L", "XL", "XXL"],
    ratings: {
      starts: 3.0,
      counts: 412
    },
    keywords: [
      "t-shirt",
      "men",
      "green",
      "sport"
    ],
    instock: true
  },
  {
    name: "Black Inferno shirt",
    brand: "Inferno",
    priceCents: 128000,
    image: "/images/products/mean-sptorts-shirt.avif",
    category: "Men",
    size: ["M","L", "XL", "XXL"],
    ratings: {
      starts: 3.5,
      counts: 521
    },
    keywords: [
      "t-shirt",
      "men",
      "black"
    ],
    instock: true
  },
  {
    name: "Black Pants",
    brand: "Inferno",
    priceCents: 328000,
    image: "/images/products/mem8.avif",
    category: "Men",
    size: ["M","L", "XL"],
    ratings: {
      starts: 4.5,
      counts: 1221
    },
    keywords: [
      "pants",
      "men",
      "black"
    ],
    instock: true
  },
  {
    name: "Men Cargo pants",
    brand: "Inferno",
    priceCents: 228000,
    image: "/images/products/men -cargo-pants2.avif",
    category: "Men",
    size: ["M","L", "XL"],
    ratings: {
      starts: 4.5,
      counts: 1221
    },
    keywords: [
      "pants",
      "men",
      "gray"
    ],
    instock: true
  },
  {
    name: "Men Cargo shorts",
    brand: "Inferno",
    priceCents: 69999,
    image: "/images/products/men-cargo-shorts.avif",
    category: "Men",
    size: ["M","L", "XL"],
    ratings: {
      starts: 2.5,
      counts: 854
    },
    keywords: [
      "pants",
      "men",
      "shorts"
    ],
    instock: true
  },
  {
    name: "Men Cargo shorts",
    brand: "Inferno",
    priceCents: 79999,
    image: "/images/products/men-cargo-shorts1.avif",
    category: "Men",
    size: ["M","L", "XL"],
    ratings: {
      starts: 2.5,
      counts: 714
    },
    keywords: [
      "pants",
      "men",
      "shorts"
    ],
    instock: true
  },
  {
    name: "Men Check shirt",
    brand: "Inferno",
    priceCents: 89999,
    image: "/images/products/men-check-shirt.avif",
    category: "Men",
    size: ["M","L", "XL"],
    ratings: {
      starts: 3.5,
      counts: 938
    },
    keywords: [
      "shirts",
      "men"
    ],
    instock: true
  },
  {
    name: "Men Stament t-shirt",
    brand: "LA studio",
    priceCents: 69999,
    image: "/images/products/Men-statement-t-shirt.avif",
    category: "Men",
    size: ["M","L", "XL"],
    ratings: {
      starts: 3.5,
      counts: 938
    },
    keywords: [
      "t-shirt",
      "men",
      "blue"
    ],
    instock: true
  },
  {
    name: "Men Nike jacket",
    brand: "Nike",
    priceCents: 350000,
    image: "/images/products/men.avif",
    category: "Men",
    size: ["M","L", "XL"],
    ratings: {
      starts: 5.0,
      counts: 2111
    },
    keywords: [
      "t-shirt",
      "men",
      "tracksuit"
    ],
    instock: true
  },
  {
    name: "Men long sleev shirt",
    brand: "Nike",
    priceCents: 250000,
    image: "/images/products/men2.avif",
    category: "Men",
    size: ["S","M","L","XL"],
    ratings: {
      starts: 4.0,
      counts: 1101
    },
    keywords: [
      "t-shirt",
      "men",
      "white",
      "long sleeve"
    ],
    instock: true
  },
  {
    name: "Baby shirt",
    brand: "Folo",
    priceCents: 250000,
    image: "/images/products/2025wk36-mrp-homepage-baby.avif",
    category: "Baby",
    size: ["XS","S"],
    ratings: {
      starts: 4.0,
      counts: 1101
    },
    keywords: [
      "t-shirt",
      "baby",
    ],
    instock: true
  },
  {
    name: "Big Kids clothes",
    brand: "Folo",
    priceCents: 250000,
    image: "/images/products/2025wk36-mrp-homepage-big-kids.avif",
    category: "Big Kids",
    size: ["XS","S"],
    ratings: {
      starts: 4.0,
      counts: 111
    },
    keywords: [
      "t-shirt",
      "kids",
      "pants"
    ],
    instock: true
  },
  {
    name: "ladies clothes",
    brand: "Folo",
    priceCents: 250000,
    image: "/images/products/2025wk36-mrp-homepage-ladies.avif",
    category: "Ladies",
    size: ["S","M","L"],
    ratings: {
      starts: 4.0,
      counts: 111
    },
    keywords: [
      "t-shirt",
      "ladies",
      "woman",
      "women",
      "skis"
    ],
    instock: true
  },
  {
    name: "ladies clothes",
    brand: "Folo",
    priceCents: 250000,
    image: "/images/products/2025wk36-mrp-homepage-pre-kids.avif",
    category: "Pre Kids",
    size: ["S","M","L"],
    ratings: {
      starts: 4.0,
      counts: 111
    },
    keywords: [
      "t-shirt",
      "ladies",
      "woman",
      "women",
      "skis"
    ],
    instock: true
  },
  {
    name: "ladies clothes",
    brand: "Folo",
    priceCents: 250000,
    image: "/images/products/2025wk36-mrp-homepage-shoes.avif",
    category: "Ladies",
    size: ["S","M","L"],
    ratings: {
      starts: 4.0,
      counts: 111
    },
    keywords: [
      "t-shirt",
      "ladies",
      "woman",
      "women",
      "skis"
    ],
    instock: true
  },
  {
    name: "ladies clothes",
    brand: "Folo",
    priceCents: 250000,
    image: "/images/products/2025wk36-mrp-homepage-sustainability.avif",
    category: "Sustainability",
    size: ["S","M","L"],
    ratings: {
      starts: 4.0,
      counts: 111
    },
    keywords: [
      "t-shirt",
      "ladies",
      "woman",
      "women",
      "skis"
    ],
    instock: true
  },
  {
    name: "Men red Jacket",
    brand: "Nike",
    priceCents: 250000,
    image: "/images/products/men3.avif",
    category: "Men",
    size: ["S","M","L"],
    ratings: {
      starts: 4.0,
      counts: 685
    },
    keywords: [
      "jacket",
      "men",
      "man",
      "red"
    ],
    instock: true
  },
  {
    name: "Men Graphic t-shirt",
    brand: "Nike",
    priceCents: 45000,
    image: "/images/products/men4.avif",
    category: "Sustainability",
    size: ["S","M","L", "XL"],
    ratings: {
      starts: 3.0,
      counts: 95
    },
    keywords: [
      "t-shirt",
      "men",
      "man",
      "white"
    ],
    instock: true
  },
  {
    name: "Men Black Jacket",
    brand: "Nike",
    priceCents: 200000,
    image: "/images/products/men5.avif",
    category: "Men",
    size: ["S","M","L", "XL"],
    ratings: {
      starts: 2.0,
      counts: 23
    },
    keywords: [
      "jacket",
      "men",
      "man",
      "black"
    ],
    instock: true
  },
  {
    name: "Men Black Jacket",
    brand: "Nike Jordan",
    priceCents: 250000,
    image: "/images/products/men6.avif",
    category: "Men",
    size: ["S","M"],
    ratings: {
      starts: 2.5,
      counts: 29
    },
    keywords: [
      "jacket",
      "men",
      "man",
      "black"
    ],
    instock: true
  },
  {
    name: "Men Black track pants",
    brand: "Nike Jordan",
    priceCents: 195000,
    image: "/images/products/men7.avif",
    category: "Men",
    size: ["S","M","L"],
    ratings: {
      starts: 3.5,
      counts: 58
    },
    keywords: [
      "pants",
      "track-suit",
      "men",
      "man",
      "black"
    ],
    instock: true
  },
  {
    name: "Men track suit hoodie",
    brand: "Nike Jordan",
    priceCents: 115000,
    image: "/images/products/men9.avif",
    category: "Men",
    size: ["S","M","L"],
    ratings: {
      starts: 3.5,
      counts: 58
    },
    keywords: [
      "hoodie",
      "track-suit",
      "men",
      "man",
      "orange"
    ],
    instock: true
  },
  {
    name: "White 58 Air jordans",
    brand: "Nike Jordan",
    priceCents: 115000,
    image: "/images/products/shies11.avif",
    category: "Shoes",
    size: ["S","M","L","XL"],
    ratings: {
      starts: 3.5,
      counts: 142
    },
    keywords: [
      "shoes",
      "air-jordan",
      "men",
      "man",
      "white"
    ],
    instock: true
  },
  {
    name: "Air max 374",
    brand: "Nike",
    priceCents: 450000,
    image: "/images/products/shoes 10.avif",
    category: "Shoes",
    size: ["S","M","L","XL"],
    ratings: {
      starts: 3.0,
      counts: 132
    },
    keywords: [
      "shoes",
      "air-max",
      "men",
      "man",
      "orange"
    ],
    instock: true
  },
  {
    name: "White Air Force 14",
    brand: "Nike",
    priceCents: 550999,
    image: "/images/products/shoes1.avif",
    category: "Shoes",
    size: ["S","M","L","XL"],
    ratings: {
      starts: 4.0,
      counts: 212
    },
    keywords: [
      "shoes",
      "air-force",
      "men",
      "man",
      "white"
    ],
    instock: true
  },
  {
    name: "White Air Force 17",
    brand: "Nike",
    priceCents: 650000,
    image: "/images/products/shoes2.avif",
    category: "Shoes",
    size: ["S","M","L","XL"],
    ratings: {
      starts: 3.5,
      counts: 111
    },
    keywords: [
      "shoes",
      "air-force",
      "men",
      "man",
      "white"
    ],
    instock: true
  },
  {
    name: "Air Max 917",
    brand: "Nike",
    priceCents: 455999,
    image: "/images/products/shoes4.avif",
    category: "Shoes",
    size: ["S","M","L","XL"],
    ratings: {
      starts: 2.5,
      counts: 95
    },
    keywords: [
      "shoes",
      "air-max",
      "men",
      "man",
      "orange"
    ],
    instock: true
  },
  {
    name: "Pink Air Max 45",
    brand: "Nike",
    priceCents: 605000,
    image: "/images/products/shoes5.avif",
    category: "Shoes",
    size: ["S","M","L","XL"],
    ratings: {
      starts: 1.5,
      counts: 65
    },
    keywords: [
      "shoes",
      "air-max",
      "women",
      "woma",
      "pink"
    ],
    instock: true
  },
  {
    name: "Black Air force 10",
    brand: "Nike",
    priceCents: 505000,
    image: "/images/products/shoes6.avif",
    category: "Shoes",
    size: ["S","M","L","XL"],
    ratings: {
      starts: 4.5,
      counts: 365
    },
    keywords: [
      "shoes",
      "air-force",
      "men",
      "man",
      "black"
    ],
    instock: true
  },
  {
    name: "Air Jordan 10",
    brand: "Nike Jordan",
    priceCents: 720999,
    image: "/images/products/shoes7.avif",
    category: "Shoes",
    size: ["S","M","L","XL"],
    ratings: {
      starts: 5.0,
      counts: 3665
    },
    keywords: [
      "shoes",
      "jordan",
      "men",
      "man",
      "black"
    ],
    instock: true
  },
  {
    name: "Blue Air Max 10",
    brand: "Nike",
    priceCents: 410000,
    image: "/images/products/shoes8.avif",
    category: "Shoes",
    size: ["S","M","L","XL"],
    ratings: {
      starts: 3.5,
      counts: 521
    },
    keywords: [
      "shoes",
      "Nike",
      "men",
      "man",
      "black"
    ],
    instock: true
  },
  {
    name: "Pink Air Max 10",
    brand: "Nike",
    priceCents: 659999,
    image: "/images/products/shoes9.avif",
    category: "Ladies",
    size: ["S","M","L","XL"],
    ratings: {
      starts: 2.5,
      counts: 21
    },
    keywords: [
      "shoes",
      "Nike",
      "woman",
      "women",
      "pink"
    ],
    instock: true
  },
  {
    name: "Jordan Air Max 46",
    brand: "Nike",
    priceCents: 658999,
    image: "/images/products/shoes11.avif",
    category: "Shoes",
    size: ["S","M","L","XL"],
    ratings: {
      starts: 4.5,
      counts: 321
    },
    keywords: [
      "shoes",
      "Nike",
      "Jordan",
      "man",
      "black"
    ],
    instock: true
  },
  {
    name: "Pink Air Max 31",
    brand: "Nike",
    priceCents: 700000,
    image: "/images/products/shoes12.avif",
    category: "Shoes",
    size: ["S","M","L","XL"],
    ratings: {
      starts: 1.5,
      counts: 19
    },
    keywords: [
      "shoes",
      "Nike",
      "Jordan",
      "women",
      "pink"
    ],
    instock: true
  },
  {
    name: "White Floats 11",
    brand: "Mpahla",
    priceCents: 659999,
    image: "/images/products/sneakers.avif",
    category: "Shoes",
    size: ["S","M","L","XL"],
    ratings: {
      starts: 3.5,
      counts: 19
    },
    keywords: [
      "shoes",
      "Nike",
      "Jordan",
      "women",
      "pink"
    ],
    instock: true
  },
  {
    name: "Women shirt",
    brand: "Mpahla",
    priceCents: 399999,
    image: "/images/products/wome2.avif",
    category: "Ladies",
    size: ["S","M","L","XL"],
    ratings: {
      starts: 3.0,
      counts: 129
    },
    keywords: [
      "shirt",
      "Mpahla",
      "Jordan",
      "women"
    ],
    instock: true
  },
  {
    name: "Women white pants",
    brand: "Mpahla",
    priceCents: 299999,
    image: "/images/products/women1.avif",
    category: "Ladies",
    size: ["S","M","L","XL"],
    ratings: {
      starts: 1.0,
      counts: 22
    },
    keywords: [
      "pants",
      "Mpahla",
      "white",
      "women",
      "woman"
    ],
    instock: true
  },
  {
    name: "Women Nike black top",
    brand: "Nike",
    priceCents: 599999,
    image: "/images/products/women3.avif",
    category: "Ladies",
    size: ["S","M","L","XL"],
    ratings: {
      starts: 4.0,
      counts: 421
    },
    keywords: [
      "top",
      "Nike",
      "black",
      "women",
      "woman"
    ],
    instock: true
  },
  {
    name: "Women Nike black top",
    brand: "Nike",
    priceCents: 399999,
    image: "/images/products/women4.avif",
    category: "Ladies",
    size: ["S","M","L","XL"],
    ratings: {
      starts: 2.0,
      counts: 61
    },
    keywords: [
      "top",
      "Nike",
      "black",
      "women",
      "woman"
    ],
    instock: true
  },
  {
    name: "Women Nike darkred top",
    brand: "Nike",
    priceCents: 399999,
    image: "/images/products/women5.avif",
    category: "Ladies",
    size: ["S","M","L","XL"],
    ratings: {
      starts: 3.5,
      counts: 265
    },
    keywords: [
      "top",
      "Nike",
      "darkred",
      "women",
      "woman"
    ],
    instock: true
  },
  {
    name: "Women Nike Jordan T-shirt",
    brand: "Nike",
    priceCents: 799999,
    image: "/images/products/women6.avif",
    category: "Ladies",
    size: ["S","M","L","XL"],
    ratings: {
      starts: 4.5,
      counts: 2865
    },
    keywords: [
      "shirt",
      "Nike",
      "red",
      "women",
      "woman"
    ],
    instock: true
  },
  {
    name: "Women Nike T-shirt",
    brand: "Nike",
    priceCents: 599999,
    image: "/images/products/women7.avif",
    category: "Ladies",
    size: ["S","M","L","XL"],
    ratings: {
      starts: 4.5,
      counts: 2865
    },
    keywords: [
      "shirt",
      "Nike",
      "white",
      "women",
      "woman"
    ],
    instock: true
  },
  {
    name: "Women Nike T-shirt",
    brand: "Nike",
    priceCents: 599999,
    image: "/images/products/women8.avif",
    category: "Ladies",
    size: ["S","M","L","XL"],
    ratings: {
      starts: 3.5,
      counts: 451
    },
    keywords: [
      "shirt",
      "Nike",
      "white",
      "women",
      "woman"
    ],
    instock: true
  },
  {
    name: "Women Nike Black pants",
    brand: "Nike",
    priceCents: 659999,
    image: "/images/products/women9.avif",
    category: "Ladies",
    size: ["S","M","L","XL"],
    ratings: {
      starts: 1.5,
      counts: 62
    },
    keywords: [
      "pants",
      "Nike",
      "black",
      "women",
      "woman"
    ],
    instock: true
  },
  {
    name: "Women Nike Brown top",
    brand: "Nike",
    priceCents: 759999,
    image: "/images/products/women10.avif",
    category: "Ladies",
    size: ["S","M","L","XL"],
    ratings: {
      starts: 1.5,
      counts: 62
    },
    keywords: [
      "top",
      "Nike",
      "brown",
      "women",
      "woman"
    ],
    instock: true
  },
];

export default products;