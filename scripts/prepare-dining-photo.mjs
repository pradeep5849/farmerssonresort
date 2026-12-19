import sharp from "sharp";
await sharp("public/images/1003554309.jpg")
  .rotate()
  .resize(810, 1440, { fit: "fill" })
  .webp({ quality: 82 })
  .toFile("public/images/1003554309.webp");
