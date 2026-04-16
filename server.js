const express = require("express");
const fs = require("fs");
const path = require("path");
const geoip = require("geoip-lite");

const app = express();
const PORT = process.env.PORT || 3000;
const LOG_FILE = path.join(__dirname, "visitors.log");

// Serve static files (for the image)
app.use("/public", express.static(path.join(__dirname, "public")));

// Main route — logs visitor info, serves the page
app.get("/", (req, res) => {
  const ip =
    (req.headers["x-forwarded-for"] || "").split(",")[0].trim() ||
    req.socket.remoteAddress;

  const userAgent = req.headers["user-agent"] || "Unknown";
  const referer = req.headers["referer"] || "Direct";
  const lang = req.headers["accept-language"] || "Unknown";
  const timestamp = new Date().toISOString();

  // GeoIP lookup
  const geo = geoip.lookup(ip) || {};
  const country = geo.country || "Unknown";
  const region = geo.region || "Unknown";
  const city = geo.city || "Unknown";
  const timezone = geo.timezone || "Unknown";
  const ll = geo.ll ? geo.ll.join(", ") : "Unknown";

  // Build log entry
  const logEntry = [
    `=== Visitor at ${timestamp} ===`,
    `IP:        ${ip}`,
    `Country:   ${country}`,
    `Region:    ${region}`,
    `City:      ${city}`,
    `Timezone:  ${timezone}`,
    `Approx:    ${ll}`,
    `Device:    ${userAgent}`,
    `Language:  ${lang}`,
    `Referer:   ${referer}`,
    "",
  ].join("\n");

  // Log to console
  console.log(logEntry);

  // Append to file
  fs.appendFile(LOG_FILE, logEntry + "\n", (err) => {
    if (err) console.error("Failed to write log:", err);
  });

  // Serve the HTML page
  res.sendFile(path.join(__dirname, "page.html"));
});

// Image route — also logs (for cases where only the image is fetched)
app.get("/image", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "preview.jpeg"));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Logs saved to: ${LOG_FILE}`);
});
