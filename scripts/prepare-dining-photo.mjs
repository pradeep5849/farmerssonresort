import sharp from "sharp";
await sharp("public/images/1003554309.jpg")
  .rotate()
  .resize(810, 1440, { fit: "fill" })
  .webp({ quality: 82 })
  .toFile("public/images/1003554309.webp");

// Separate rendition from the original portrait. Keep the existing card intact.
await sharp("public/images/1003554309.jpg")
  .rotate()
  .resize({ width: 1296, withoutEnlargement: true })
  .webp({ quality: 84 })
  .toFile("public/images/group-dining-hall.webp");
