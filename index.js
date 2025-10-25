require('dotenv').config();

const express = require("express") // fungsinya sama aj akayak import
const cors = require("cors");
const app = express();


// middleware untuk semua
app.use(cors());
// kalo pakai cors bisa nyambungin frontend sama backend meskipun beda port
// app.use cors harus lebih dulu dibanding app.use express biasa

//middleware unutk parsing JSON body
app.use(express.json());


// Deklarasi routes dibawah sini

const siswaRoutes = require('./routes/siswaRoute')
app.use('/api/siswa', siswaRoutes)

// panggil route


//handler basic buat error
app.use((err, req, res, next) => {
    console.error(err);
    res.status(err.status || 500).json({error : err.message || "Internal Server Error "}); 
});

// const buat jalaanin server yang udah ditambha di atas
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server berjalan di port ${PORT}`);
});