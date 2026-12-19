type StayPoster = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const stayPosters: Partial<Record<string, StayPoster>> = {
  "pinewood-cottages": {
    src: "/images/stay-cards/premium-pinewood-cottage.avif",
    alt: "Premium Pinewood Cottage at Farmers Son Resort, with its starting tariff, two queen-size beds and attached bathroom",
    width: 1199,
    height: 1312,
  },
  "bamboo-cabins": {
    src: "/images/file_00000000c63882118c4eb6e39a27c2d0.png",
    alt: "Bamboo Cabin Room at Farmers Son Resort, with its starting tariff, queen-size bed and separate private restroom",
    width: 1199,
    height: 1312,
  },
  "bamboo-dormitory": {
    src: "/images/file_0000000092a4821197325df4cea3a4f4.png",
    alt: "Five-sharing Bamboo Dormitory at Farmers Son Resort, with its starting tariff, five beds and private external restroom",
    width: 1217,
    height: 1292,
  },
  "army-tents": {
    src: "/images/stay-cards/army-tent-stay.avif",
    alt: "Army Tent Stay at Farmers Son Resort, with starting tariff, three- and seven-sharing layouts, and nearby private restrooms",
    width: 1218,
    height: 1292,
  },
  "farmers-heritage-rooms": { src: "/images/stay-cards/IMG-20261217-WA0046.jpg", alt: "Farmers Heritage Rooms, four sharing", width: 1122, height: 1402 },
  "arabica-room-103": { src: "/images/stay-cards/file_00000000b7248208963c57414dfd6e3f.png", alt: "Arabica Room 103, nine sharing", width: 1121, height: 1403 },
  "coffee-estate-room-106": { src: "/images/stay-cards/IMG-20261217-WA0040.jpg", alt: "Coffee Estate Room 106, thirteen sharing", width: 1200, height: 1400 },
};
