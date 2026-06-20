const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('<h1>Sukses! Aplikasi Simulasi UAS Berhasil Berjalan di Docker! 🎓🚀</h1>');
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Aplikasi berjalan di port ${PORT}`);
});