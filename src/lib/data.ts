import { IMG } from "../images";

export const CAFE = {
  name: "Chaayos",
  place: "Mindspace, Airoli",
  address: "Ground Floor, Mindspace Building, Unit no. 01B, MIDC INDL Area, Airoli, Navi Mumbai, Mumbai, Maharashtra 400708",
  phone: "+917208485070",
  phoneDisplay: "+91 72084 85070",
  mapQuery: "Chaayos Mindspace Airoli Navi Mumbai",
};

export const PAGES = [
  { to: "/", label: "Home", sub: "Welcome" },
  { to: "/menu", label: "Menu", sub: "From the counter" },
  { to: "/chai-studio", label: "Chai Studio", sub: "Make it yours" },
  { to: "/the-cafe", label: "The Café", sub: "Our little corner" },
  { to: "/reviews", label: "Kind Words", sub: "What Airoli says" },
  { to: "/visit", label: "Visit", sub: "Find your way" },
];

export type MenuItem = { name: string; desc: string; price: number; tag?: string };
export type MenuCategory = { id: string; title: string; hindi: string; blurb: string; image: string; items: MenuItem[] };

export const MENU: MenuCategory[] = [
  {
    id: "chai",
    title: "Chai",
    hindi: "चाय",
    blurb: "Kettle-brewed, slow-simmered and built to your exact taste — adrak wali, less sugar, extra kadak.",
    image: IMG.pour,
    items: [
      { name: "Desi Chai", desc: "The everyday classic. Milk, patti, sugar, patience.", price: 89, tag: "Customisable" },
      { name: "Kulhad Chai", desc: "Poured into clay, so every sip smells like the first monsoon rain.", price: 119, tag: "Bestseller" },
      { name: "Adrak Chai", desc: "Fresh ginger crushed into the pot. Warm to the back of the throat.", price: 99 },
      { name: "Elaichi Chai", desc: "Green cardamom, gently bruised, quietly fragrant.", price: 99 },
      { name: "Tulsi Chai", desc: "Holy basil steeped slowly — soft, herbal, calming.", price: 99 },
      { name: "Masala Chai", desc: "A house blend of warming spices with a little kick.", price: 109 },
      { name: "Kesar Chai", desc: "Saffron strands, thick milk, a golden finish.", price: 139, tag: "Indulgent" },
      { name: "Chai Matki", desc: "A take-home carton of your own chai — for the whole table.", price: 449, tag: "Share" },
    ],
  },
  {
    id: "bites",
    title: "Street Bites",
    hindi: "नाश्ता",
    blurb: "Mumbai's roadside favourites, plated for a desk-break rhythm.",
    image: IMG.vada,
    items: [
      { name: "Vada Pav", desc: "Crisp potato vada, garlic chutney, one fried green chilli.", price: 79, tag: "Bestseller" },
      { name: "Bun Maska", desc: "Soft pav, a generous slab of butter. Dunk it in chai.", price: 69, tag: "Classic" },
      { name: "Samosa", desc: "Flaky, spiced potato and peas, with tangy chutneys.", price: 69 },
      { name: "Chilli Cheese Toast", desc: "Toasted, melty, with green chilli heat.", price: 119 },
      { name: "Veg Grilled Sandwich", desc: "Garden vegetables, green chutney, a proper crunch.", price: 139 },
      { name: "Maggi, Masala Style", desc: "The 2 a.m. comfort, with vegetables and a masala pinch.", price: 109 },
    ],
  },
  {
    id: "meals",
    title: "Parathas & Meals",
    hindi: "खाना",
    blurb: "For the days when a snack just won't do.",
    image: IMG.paratha,
    items: [
      { name: "Aloo Paratha", desc: "Stuffed, golden, with curd, pickle and white butter.", price: 149, tag: "Comfort" },
      { name: "Paneer Paratha", desc: "Spiced paneer folded into whole-wheat dough.", price: 169 },
      { name: "Dine @ ₹99 Combo", desc: "A pocket-friendly plate — ask the counter what's on today.", price: 99, tag: "Value" },
      { name: "Rajma Chawal Bowl", desc: "Slow-cooked kidney beans, steamed rice, a spoon of ghee.", price: 179 },
      { name: "Khichdi Bowl", desc: "Soft, buttery, deeply comforting.", price: 159 },
    ],
  },
  {
    id: "cool",
    title: "Coolers & Coffee",
    hindi: "ठंडा",
    blurb: "For the afternoons when Airoli decides to be warm.",
    image: IMG.hero,
    items: [
      { name: "Iced Tea, Lemon", desc: "Black tea, lemon, a little mint, lots of ice.", price: 129 },
      { name: "Cold Coffee", desc: "Creamy, chilled, made to wake up a Monday.", price: 149 },
      { name: "Filter Coffee", desc: "Strong, frothy and south-Indian in spirit.", price: 99 },
      { name: "Masala Cooler", desc: "Jaljeera-inspired fizz with a whisper of chaat masala.", price: 119 },
    ],
  },
  {
    id: "sweet",
    title: "Something Sweet",
    hindi: "मीठा",
    blurb: "A small full-stop to a long chai.",
    image: IMG.bun,
    items: [
      { name: "Choco Brownie", desc: "Fudgy, dense, made for dunking.", price: 99 },
      { name: "Chai Cookies", desc: "Crumbly, buttery, with a hint of tea spice.", price: 79 },
      { name: "Mawa Cake Slice", desc: "Irani-café style, soft and milky.", price: 89 },
    ],
  },
];

export type Review = {
  name: string;
  meta: string;
  when: string;
  text: string;
  tags: string[];
  rating: number;
  response?: string;
};

export const REVIEWS: Review[] = [
  {
    name: "Nagma Khan",
    meta: "6 reviews · 7 photos",
    when: "4 months ago",
    rating: 5,
    tags: ["Customise", "Vibe"],
    text: "Best place for chai lovers in Airoli! Chaayos is not just a chai shop, it's an experience. I love that you can customize your chai to the exact taste — adrak wali, less sugar, extra kadak — they get it right every time.",
  },
  {
    name: "Sweta P",
    meta: "Local Guide · 160 reviews · 1,140 photos",
    when: "2 months ago",
    rating: 5,
    tags: ["Customise", "Budget"],
    text: "I love how we can customise the tea here. Price per person ₹1–200.",
  },
  {
    name: "Mayur Bharat",
    meta: "2 reviews",
    when: "4 months ago",
    rating: 5,
    tags: ["Vibe", "Food"],
    text: "Amazing chai, delicious bites, and a perfect vibe! Chaayos is the place where every sip feels special. Great taste, great ambience, and definitely worth coming back for!",
  },
  {
    name: "Chitra Sharda",
    meta: "12 reviews",
    when: "a month ago",
    rating: 5,
    tags: ["Vibe"],
    text: "Take a chill pill place.",
    response: "Hi Chitra Sharda, thanks for your kind words. We are glad that you loved your Chaayos experience.",
  },
  {
    name: "Kiran Jadhav",
    meta: "1 review",
    when: "3 months ago",
    rating: 5,
    tags: ["Service"],
    text: "Best service. Food: 5. Service: 5. Atmosphere: 5.",
  },
  {
    name: "Demon Slayer-Asia Official Hindi",
    meta: "1 review",
    when: "4 months ago",
    rating: 5,
    tags: ["Service", "Takeaway"],
    text: "EXCELLENT SERVICE 👍🏻 — order type: take out.",
  },
  {
    name: "Ajay Raghu",
    meta: "1 review",
    when: "3 months ago",
    rating: 5,
    tags: ["Service", "Food"],
    text: "Best service. Food: 5. Service: 5.",
  },
  {
    name: "Rutik Jogale",
    meta: "New",
    when: "a week ago",
    rating: 5,
    tags: ["Service", "Food"],
    text: "New. Food: 5. Service: 5.",
  },
];
