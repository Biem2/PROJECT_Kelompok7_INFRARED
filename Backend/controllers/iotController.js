// controllers/iotController.js
const { SensorLog } = require("../models"); // <-- PENTING: Import Model

exports.receiveSensorData = async (req, res) => {
  try {
    // 1. Tangkap data dari body request (dikirim oleh ESP32)
    const { suhu, kelembaban, cahaya } = req.body;

    // 2. Validasi sederhana
    if (suhu === undefined || kelembaban === undefined) {
      return res.status(400).json({
        status: "error",
        message: "Data suhu atau kelembaban tidak valid",
      });
    }

    // 3. Simpan ke Database (Insert)
    const newData = await SensorLog.create({
      suhu: parseFloat(suhu),
      kelembaban: parseFloat(kelembaban),
      cahaya: parseInt(cahaya) || 0, // Default 0 jika tidak ada data cahaya
    });

    // Log agar terlihat di terminal (Ubah icon jadi Floppy Disk 💾 menandakan saved)
    console.log(
      ` 💾  [SAVED] Suhu: ${suhu}°C | Lembab: ${kelembaban}% | Cahaya: ${cahaya}`
    );

    // 4. Beri respon sukses ke ESP32
    res.status(201).json({ status: "ok", message: "Data berhasil disimpan" });
  } catch (error) {
    console.error("Gagal menyimpan data:", error);
    res.status(500).json({ status: "error", message: error.message });
  }
};

exports.getSensorHistory = async (req, res) => {
  try {
    // Ambil 20 data terakhir, urut dari yang paling baru
    const data = await SensorLog.findAll({
      limit: 20,
      order: [["createdAt", "DESC"]],
    });

    // Balik urutannya agar di grafik muncul dari Kiri (Lama) ke Kanan (Baru)
    const formattedData = data.reverse();

    res.json({
      status: "success",
      data: formattedData,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
