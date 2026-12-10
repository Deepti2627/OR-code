// Generates a permanent (static) QR code for the Play Store link in Link.ts.
// The URL is encoded directly into the QR image — no shortener or redirect
// service is involved, so the code never expires.
const fs = require("fs");
const path = require("path");
const QRCode = require("qrcode");

const linkFile = path.join(__dirname, "Link.ts");
const match = fs.readFileSync(linkFile, "utf8").match(/https?:\/\/\S+/);
if (!match) {
  console.error(`No URL found in ${linkFile}`);
  process.exit(1);
}
const url = match[0].replace(/["'`;]+$/, "");

const outDir = path.join(__dirname, "output");
fs.mkdirSync(outDir, { recursive: true });

const options = {
  errorCorrectionLevel: "H", // survives up to ~30% damage/logo overlay
  margin: 4,
  color: { dark: "#000000", light: "#FFFFFF" },
};

(async () => {
  const png = path.join(outDir, "playstore-qr.png");
  const svg = path.join(outDir, "playstore-qr.svg");

  await QRCode.toFile(png, url, { ...options, width: 1024 });
  fs.writeFileSync(svg, await QRCode.toString(url, { ...options, type: "svg" }));

  console.log(`URL: ${url}`);
  console.log(`PNG: ${png}`);
  console.log(`SVG: ${svg}`);
})();
