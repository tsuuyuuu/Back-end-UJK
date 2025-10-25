const pool = require('../config/db');

module.exports = {

    //req → request, berisi data dari client (misal form, query, params)
    //res → response, buat balikin data ke client (JSON, HTML, teks, dll)
    //next → fungsi yang dipakai buat meneruskan request ke mkodedleware / handler berikutnya


    // Ambil semua data
    getAll: async (req, res, next) => {
        try {
            const [rows] = await pool.execute(
                'select * from siswa'
            ); // pakai select * untuk get semua row dalam table siswa
            res.json(rows);

        } catch (error) {
            next(error);
        }
    },
    
    // GET by kode dari table siswa /api/siswa/:kode
    getBykode: async (req, res, next) => {
        try {
            const kode = parseInt(req.params.kode, 10); // request kode pakai parse int dan diambil pakai angka desimal (10)
            const [rows] = await pool.execute('SELECT * FROM siswa WHERE kode = ?', [kode]);

            if (rows.length === 0) return res.status(404).json({ message: 'Maaf data siswa tkodeak ditemukan' });
            res.json(rows[0]);

        } catch (error) {
            next(error);
        }
    },

    // Create
    create: async (req, res, next) => {
        try {
            const { nama, alamat, tgl, jurusan} = req.body;
            
            const [result] = await pool.execute(
                'insert into siswa (nama, alamat, tgl, jurusan) values (?, ?, ?, ?)',
                [nama, alamat || null, tgl || null, jurusan || null]
            );

            res.status(201).json({ kode: result.insertId, nama, alamat: alamat || null, tgl : tgl || null, jurusan : jurusan || null});
        } catch (error) {
            next(error);
        }
    },

    //Update
    update: async (req, res, next) => {
        try {
            const kode = parseInt(req.params.kode, 10); // get kode dulu baru bisa update sesuai kode
            const { nama, alamat, tgl, jurusan} = req.body;

            // disimpan disni
            const fields = [];
            const values = [];

            // make sure data ada
            if (nama !== undefined) { fields.push('nama = ?'); values.push(nama); }
            if (alamat !== undefined) { fields.push('alamat = ?'); values.push(alamat); }
            if (tgl !== undefined) { fields.push('tgl = ?'); values.push(tgl); }
            if (jurusan !== undefined) { fields.push('jurusan = ?'); values.push(jurusan); }

            // make sure ada perubahan
            if (fields.length === 0) return res.status(404).json({ message: 'Nothing to update' });
            values.push(kode);

            const sql = `update siswa set ${fields.join(',')} where kode = ?`;
            const [result] = await pool.execute(sql, values);

            //kalo kode ga ditemukan
            if (result.affectedRows === 0) return res.status(404).json({ message: 'Data siswa yang kamu cari tkodeak ada' })
            res.json({ message: 'Data siswa berhasil diperbarui' }) // kalo parameter nya false ini yang keluar
        } catch (error) {
            next(error)
        }
    },

    // Delete
    delete: async (req, res, next) => {
        try {
            const kode = parseInt(req.params.kode, 10);
            const [result] = await pool.execute('delete from siswa where kode = ?', [kode]);

            if (result.affectedRows === 0) return res.status(404).json({ message: 'Data siswa yang kamu cari tkodeak ada' });
            res.json({ message: 'Data siswa berhasil dihapus' })
        } catch (error) {
            next(error);
        }
    }
}

