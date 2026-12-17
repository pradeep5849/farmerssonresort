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
    src: "/images/stay-cards/bamboo-cabin-room.avif",
    alt: "Bamboo Cabin Room at Farmers Son Resort, with its starting tariff, queen-size bed and separate private restroom",
    width: 1199,
    height: 1312,
  },
  "bamboo-dormitory": {
    src: "/images/stay-cards/bamboo-dormitory-five-sharing.avif",
    alt: "Five-sharing Bamboo Dormitory at Farmers Son Resort, with its starting tariff, five beds and private external restroom",
    width: 1218,
    height: 1292,
  },
  "army-tents": {
    src: "/images/stay-cards/army-tent-stay.avif",
    alt: "Army Tent Stay at Farmers Son Resort, with starting tariff, three- and seven-sharing layouts, and nearby private restrooms",
    width: 1218,
    height: 1292,
  },
};
