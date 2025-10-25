require('dotenv').config(); //load env

const mysql = require('mysql2/promise');

//parse BD_URL di .env
const dbURL = process.env.DATABASE_URL;
if (!dbURL) { // kalo dburl gaada maka akan muncul error
    throw new Error('Database belum di set di .env');
}

const url = new URL(dbURL); // dbURL di ubah pakai const

// buat pool unutk tempat koneksi nya
const pool = mysql.createPool({
    host                : url.hostname,
    user                : url.username,
    password            : url.password,
    database            : url.pathname.replace(/^\//, ''), // buat path tanpa loading slash
    port                : url.port ? Number(url.PORT) : 3306,
    waitForConnections  : true,
    connectionLimit     : 4, // buat limit tapi ga wajib
    queueLimit          : 0,
});

module.exports = pool