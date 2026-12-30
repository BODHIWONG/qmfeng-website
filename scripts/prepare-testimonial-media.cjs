// Assemble the owner's exact 1080p upload at build time; static MP4 supports browser range requests.
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const dir = path.resolve(__dirname, "../media/qimen-testimonial-v2");
const output = path.resolve(__dirname, "../public/videos/qimen-testimonial-website-1080p-v2.mp4");
const parts = Array.from({ length: 11 }, (_, i) => fs.readFileSync(path.join(dir, `part-${String(i).padStart(2, "0")}.bin`)));
const media = Buffer.concat(parts);
const expected = "6c5dd4917dcfb39964a7eb1d55325796f2fb79d5229ef961a9d89f085b306113";
if (media.length !== 23704737 || crypto.createHash("sha256").update(media).digest("hex") !== expected) {
  throw new Error("Qimen testimonial V2 checksum mismatch");
}
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, media);
console.log("Verified and assembled original Qimen testimonial V2 (1080p)");
