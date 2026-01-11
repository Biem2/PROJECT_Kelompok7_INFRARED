// server.js
const express = require("express");
const cors = require("cors");
const app = express();
const port = 3001; // Port disesuaikan dengan Modul 12 & 14 [cite: 103, 240]

// --- MIDDLEWARE ---
// Mengizinkan akses dari frontend (React) dan parsing JSON
app.use(cors());
app.use(express.json()); // Supaya bisa baca req.body dari ESP32 [cite: 311]

// --- ROUTES ---
// Mengambil rute dari folder routes/iot.js
const iotRoutes = require("./routes/iot");

// Mendaftarkan rute dengan awalan '/api/iot'
// Jadi alamatnya nanti: http://localhost:3001/api/iot/data
app.use("/api/iot", iotRoutes);

// --- JALANKAN SERVER ---
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  console.log(`Endpoint siap di: http://localhost:${port}/api/iot/data`);
});
