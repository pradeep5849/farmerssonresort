export const siteUrl = "https://farmerssonresort.com";
export const indexingEnabled = process.env.SITE_INDEXABLE === "true";
export const business = {
  name: "Farmers Son Resort",
  phone: "+91 89719 98888",
  phoneHref: "tel:+918971998888",
  alternatePhone: "+91 97316 51888",
  alternateHref: "tel:+919731651888",
  email: "manager@farmerssonresort.com",
  address:
    "Heddurga Road, near Gundan Bellur, Palya Circle, off NH 75, Kittaganamane, Sakleshpur, Karnataka 573134",
  maps: "https://www.google.com/maps/dir/?api=1&destination=Farmers+Son+Resort+and+Adventurous+Sports+Sakleshpur",
  reviews:
    "https://www.tripadvisor.in/Hotel_Review-g13008399-d7646829-Reviews-Farmers_Son_Resort_Adventurous_Sports-Kittaganamane_Hassan_District_Karnataka.html",
};
export const navigation = [
  ["Our story", "/about-us/"],
  ["Book a Stay", "/accommodation/"],
  ["Book a Day Outing", "/day-outing/"],
  ["Groups", "/group-packages/"],
  ["Activities & tariffs", "/activity-tariffs/"],
  ["Gallery", "/gallery-pinterest/"],
  ["Journal", "/blogs/"],
  ["Contact", "/contact-us/"],
] as const;
export function whatsapp(
  message = "Hello Farmers Son Resort, I would like to enquire about a stay.",
) {
  return `https://wa.me/918971998888?text=${encodeURIComponent(message)}`;
}
export const stays = [
  {
    id: "pinewood-cottages",
    name: "Pinewood cottages",
    image: "pinewood-cottages-exterior",
    detail:
      "Wood-panelled rooms and a private veranda. A simple, comfortable base for slow mornings and outdoor days.",
    amenities: [
      "Attached western-style bathroom",
      "Shower with hot water geyser",
      "Television",
      "Private veranda",
    ],
    extra: "Cottage rates are available on enquiry.",
  },
  {
    id: "bamboo-cabins",
    name: "Bamboo cabins",
    image: "bamboo-cabins-exterior",
    detail:
      "Raised bamboo rooms with a balcony, surrounded by the resort’s greenery.",
    amenities: [
      "Television",
      "Private balcony",
      "Western-style restrooms below the rooms",
      "Restroom reserved for your group",
    ],
    extra: "Restrooms are separate from the bedrooms.",
  },
  {
    id: "bamboo-dormitory",
    name: "Bamboo dormitory",
    image: "bamboo-dormitory-beds",
    detail:
      "A shared stay for friends and groups, with single cots and bunk beds in a bamboo setting.",
    amenities: [
      "Single cots and bunk beds",
      "Fan and air cooler",
      "Separate western-style restroom",
      "Group-exclusive restroom access",
    ],
    extra:
      "Tell us your group size so we can confirm the sleeping arrangement.",
  },
  {
    id: "army-tents",
    name: "Weatherproof army tents",
    image: "army-tent-exterior",
    detail:
      "The feel of camping with single beds, a fan and an air cooler for a straightforward group getaway.",
    amenities: ["Weatherproof tent", "Single beds", "Fan", "Air cooler"],
    extra:
      "Ask the team about bathroom access and the right tent for your group.",
  },
  {
    id: "alpine-tents",
    name: "Alpine tent camping",
    image: "alpine-camping-tent",
    detail:
      "Two-sharing tents for a simple camping experience within the resort’s secured compound.",
    amenities: [
      "Two-sharing tents",
      "Secured compound",
      "Separate western-style restroom",
    ],
    extra:
      "Published alpine tent tariff: ₹1,575 per guest, including GST. Confirm dates and inclusions.",
  },
  {
    id: "car-stay",
    name: "Mercedes car stay",
    image: "mercedes-car-stay",
    detail:
      "A car converted into a bed for an unusual overnight experience within the private camping compound.",
    amenities: [
      "Car-converted bed",
      "Private secured compound",
      "Separate western-style restroom",
    ],
    extra: "Ask about availability, sleeping capacity and the current rate.",
  },
];
export const paidActivities = [
  ["Paintball", "₹300 per person"],
  ["ATV bike", "₹250 for 2 slabs*"],
  ["Dirt bike", "₹150 for 2 slabs*"],
  ["Zipline", "₹50 per guest"],
  ["Cycle", "₹50 per guest"],
  ["Trekking guide", "₹500 per team"],
  ["Fish spa", "₹250 for 20 minutes"],
  ["Bullock cart", "₹750 per cart, up to 6 guests"],
  ["Body zorbing", "₹200"],
  ["Water zorbing", "₹300"],
  ["Horse riding", "₹200 per person"],
];
export const activityGroups = [
  {
    name: "In the water",
    image: "pool-water-slide",
    items: [
      "Swimming and plunge pool",
      "Water slide",
      "Group rain dance",
      "Mud volleyball",
    ],
  },
  {
    name: "A little adventure",
    image: "resort-activity-area",
    items: [
      "Rifle and pistol shooting",
      "Archery",
      "Rope courses and obstacles",
      "Sumo suit wrestling",
    ],
  },
  {
    name: "Play together",
    image: "giant-chess-board",
    items: [
      "Giant chess and Connect Four",
      "Table tennis and carrom",
      "Cricket net and volleyball",
      "Children’s play area and trampoline",
    ],
  },
];
