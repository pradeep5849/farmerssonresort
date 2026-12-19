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
  stayCheckIn: "12 noon",
  stayCheckOut: "10 am",
  dayVisitHours: "10 am–5 pm",
  reviews:
    "https://www.tripadvisor.in/Hotel_Review-g13008399-d7646829-Reviews-Farmers_Son_Resort_Adventurous_Sports-Kittaganamane_Hassan_District_Karnataka.html",
};
export const navigation = [
  ["Home", "/"],
  ["Our story", "/about-us/"],
  ["Book a Stay", "/accommodation/"],
  ["Book a Day Outing", "/day-outing/"],
  ["Groups", "/group-packages/"],
  ["Facilities & Experiences", "/facilities-experiences/"],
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
    name: "Premium Pinewood Cottage",
    enquiryOption: "Pinewood cottages",
    image: "pinewood-cottages-exterior",
    detail: "",
    price: 2200,
    unit: "person/day",
    occupancy: "2 queen-size beds",
    bathroom: "Attached bathroom",
    amenities: [
      "300 sq. ft.",
      "2 queen-size beds",
      "Attached bathroom",
      "Hot water",
      "TV + DTH",
      "Generator backup",
      "Good mobile network",
      "No Wi-Fi",
    ],
    extra: "",
  },
  {
    "id": "farmers-heritage-rooms",
    "name": "Farmers Heritage Rooms – 4 Sharing",
    "enquiryOption": "Farmers Heritage Rooms – 4 Sharing",
    "image": "",
    "detail": "",
    "price": 2500,
    "unit": "person/day",
    "occupancy": "4 guests",
    "bathroom": "Attached restroom",
    "amenities": [
      "Rooms 101 & 102: 1,250 sq. ft., 1 king + 1 queen bed",
      "Rooms 104 & 105: 750 sq. ft., 2 queen beds",
      "Attached restroom",
      "Geyser with hot water",
      "Comfortable seating area"
    ],
    "extra": ""
  },
  {
    "id": "arabica-room-103",
    "name": "Arabica Room 103 – 9 Sharing",
    "enquiryOption": "Arabica Room 103 – 9 Sharing",
    "image": "",
    "detail": "",
    "price": 2500,
    "unit": "person/day",
    "occupancy": "Up to 9 guests",
    "bathroom": "",
    "amenities": [
      "Queen-size double beds",
      "Dormitory-style arrangement",
      "Up to 9 guests",
      "Spacious shared accommodation"
    ],
    "extra": ""
  },
  {
    "id": "coffee-estate-room-106",
    "name": "Coffee Estate Room 106 – 13 Sharing",
    "enquiryOption": "Coffee Estate Room 106 – 13 Sharing",
    "image": "",
    "detail": "",
    "price": 2500,
    "unit": "person/day",
    "occupancy": "Up to 13 guests",
    "bathroom": "Multiple attached toilets",
    "amenities": [
      "Queen-size double beds",
      "Dormitory-style arrangement",
      "Up to 13 guests",
      "Multiple bathrooms"
    ],
    "extra": ""
  },
  {
    id: "pepper-trail-room",
    name: "Pepper Trail Room – 2 Sharing",
    enquiryOption: "Pepper Trail Room – 2 Sharing",
    image: "pepper-trail-room",
    detail:
      "A cosy and comfortable room surrounded by the serene beauty of the coffee plantation, perfect for a relaxing stay for 2 guests.",
    price: 2200,
    unit: "person/day",
    occupancy: "Double occupancy · 2 guests",
    bathroom: "Attached modern bathroom with geyser and hot water",
    amenities: [
      "Comfortable double bed",
      "Plantation views through windows",
      "Wooden seating & table",
      "Dressing mirror with shelf",
      "Attached modern bathroom with geyser & hot water",
      "Peaceful, naturally refreshing surroundings",
      "Private sit-out with chairs",
      "Warm, homely interiors with wooden ceiling",
    ],
    extra:
      "Ideal for couples, friends or anyone looking for a peaceful plantation getaway.",
  },
  {
    id: "bamboo-cabins",
    name: "Bamboo Cabin Room",
    enquiryOption: "Bamboo cabins",
    image: "bamboo-cabins-exterior",
    detail: "",
    price: 1700,
    unit: "person/day",
    occupancy: "2 adults + 1 child",
    bathroom:
      "Private restroom approximately 10 metres from the cabin; no attached bathroom",
    amenities: [
      "200 sq. ft.",
      "1 queen-size bed",
      "Suitable for 2 adults + 1 child",
      "TV + DTH",
      "Private restroom approximately 10 metres from the cabin",
      "No attached bathroom",
      "Hot water",
      "Generator backup",
      "Good mobile network",
      "No Wi-Fi",
    ],
    extra: "",
  },
  {
    id: "bamboo-dormitory",
    name: "Bamboo Dormitory – 5 Sharing",
    enquiryOption: "Bamboo dormitory",
    image: "army-tent-beds",
    detail: "",
    price: 1700,
    unit: "person/day",
    occupancy: "5 individual beds",
    bathroom:
      "Dedicated private restroom next to the room; no attached bathroom",
    amenities: [
      "5 individual beds",
      "Bamboo-style interiors",
      "Coffee plantation surroundings",
      "Dedicated private restroom next to the room",
      "No attached bathroom",
      "Geyser hot water",
      "Generator backup",
      "Good mobile network",
      "No Wi-Fi",
    ],
    extra: "",
  },
  {
    id: "army-tents",
    name: "Army Tent Stay",
    enquiryOption: "Weatherproof army tents",
    image: "army-tent-exterior",
    detail: "Ideal for groups who prefer staying together.",
    price: 1700,
    unit: "person/day",
    occupancy: "7-sharing tent; two 3-sharing tents",
    bathroom: "Private restrooms outside the tents",
    amenities: [
      "7-sharing tent",
      "3-sharing tents – 2 available",
      "Individual cot beds",
      "Fans & air coolers",
      "Private restrooms nearby",
      "No attached bathroom",
      "Hot water (geyser)",
      "Generator backup",
      "Good mobile network",
      "No Wi-Fi",
    ],
    extra: "Restrooms are located outside the tents.",
  },
  {
    id: "alpine-tents",
    name: "Alpine tent camping",
    enquiryOption: "Alpine tents",
    image: "alpine-camping-tent",
    detail:
      "Two-sharing tents for a simple camping experience within the resort’s secured compound.",
    price: 1500,
    unit: "person/day",
    occupancy: "Two-sharing tents",
    bathroom: "Separate western-style restroom in the camping compound",
    amenities: [
      "Two-sharing tents",
      "Secured compound",
      "Separate western-style restroom",
    ],
    extra: "",
  },

];
export function formatRupees(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}
export function stayPrice(stay: (typeof stays)[number]) {
  return stay.price === null
    ? "Price on enquiry"
    : `Starting from ${formatRupees(stay.price)}/${stay.unit}`;
}
export const stayTariffNote =
  "Children below 12 years: 50% tariff for all stays. Prices vary depending on occupancy, travel dates and availability. Contact us for the final tariff.";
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
