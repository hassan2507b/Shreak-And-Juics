const img = (n) => `img/${n}.webp`;

export const CATEGORIES = [
  { id: "juices", label: "Fresh juices", blurb: "Pressed to order, nothing added.", small: 200, large: 300 },
  { id: "shakes", label: "Shakes", blurb: "Thick, cold and made with real fruit.", small: 300, large: 450 },
  { id: "veg", label: "Vegetable juices", blurb: "Green, earthy and good for you.", small: 180, large: 280 },
  { id: "falooda", label: "Falooda", blurb: "Our signature dessert glass.", small: 1200, large: 2000 },
];

const make = (cat, list) =>
  list.map(([name, image]) => {
    const c = CATEGORIES.find((x) => x.id === cat);
    return {
      id: `${cat}-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      name,
      image: img(image),
      category: cat,
      small: c.small,
      large: c.large,
    };
  });

export const MENU = [
  ...make("juices", [
    ["Orange Juice", "orange"],
    ["Apple Juice", "apple-juics"],
    ["Mango Juice", "mango"],
    ["Pineapple Juice", "pinapple"],
    ["Watermelon Juice", "watermasalon"],
    ["Pomegranate Juice", "pomegranate"],
    ["Strawberry Juice", "stawberry"],
    ["Grape Juice", "graps"],
  ]),
  ...make("shakes", [
    ["Banana Shake", "banana"],
    ["Mango Shake", "mango-shaek"],
    ["Chocolate Shake", "chochate-shake"],
    ["Strawberry Shake", "shake-pinaple"],
    ["ABC Shake", "abc"],
    ["Vanilla Shake", "vanilla"],
    ["Protein Shake", "protien"],
    ["Oreo Shake", "oreo"],
  ]),
  ...make("veg", [
    ["Detox Water", "detox"],
    ["Lemon Juice", "lemon"],
    ["Bitter Gourd Juice", "karela"],
    ["Beetroot Juice", "beetroot"],
    ["Carrot Juice", "carrot"],
    ["Cucumber Juice", "cocumber"],
    ["Mint & Lemon Juice", "mint"],
    ["Spinach Juice", "spincah"],
  ]),
  ...make("falooda", [["Signature Falooda", "falooda"]]),
];

export const SLIDES = [
  { image: img("layers-berry-chia-seed-smoothies-colorful-healthy"), title: "Sweet ice-cream shakes", text: "A different vitamin boost for every day." },
  { image: img("front-view-immunity-boosting-foods-with-citrus-ginger"), title: "Citrus & ginger blends", text: "Bright, sharp and good for you." },
  { image: img("high-angle-milkshake-glasses-tray-with-mint-copy-space"), title: "Chocolate shakes", text: "Rich, creamy and ice cold." },
];

export const rs = (n) => `Rs ${n.toLocaleString("en-PK")}`;
