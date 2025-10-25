module.exports = {

    // pemesanan 
    // untuk buat pesanan
    validateSiswaCreate: (req, res, next) => {
        const { nama, alamat, tgl, jurusan } = req.body;
        const errors = []; // error disimpan sebagai array

        if (!nama || typeof nama !== 'string' || nama.trim().length < 2) {
            errors.push('Nama wajib dengan minimal 2 karakter')
        }
        if (alamat !== undefined && (typeof alamat !== 'string' || alamat.trim().length < 2)) {
            errors.push('alamat wajib dengan minimal 2 karakter');
        }
        if (tgl !== undefined && isNaN(Date.parse(tgl))) {
            errors.push('tanggal Lahir harus sesuai dan valid');
        }
        if (jurusan !== undefined && (typeof jurusan !== 'string' || jurusan.trim().length < 2)) {
            errors.push('Jurusan wajib dengan minimal 2 karakter');
        }
        if (errors.length) return res.status(400).json({ errors });
        next();
    },

    // untuk ubah pesanan jika ada kesalahan
    validateSiswaUpdate: (req, res, next) => {
        const { nama, alamat, tgl, jurusan } = req.body;
        const errors = [];

        if (nama !== undefined && (typeof nama !== 'string' || nama.trim().length < 2)) {
            errors.push('Nama wajib dengan minimal 2 karakter');
        }
        if (alamat !== undefined && (typeof alamat !== 'string' || alamat.trim().length < 2)) {
            errors.push('Alamat wajib dengan minimal 2 karakter');
        }
        if (tgl !== undefined && isNaN(Date.parse(tgl))) {
            errors.push('Tanggal harus valid');
        }
        if (jurusan !== undefined && (typeof jurusan !== 'string' || jurusan.trim().length < 2)) {
            errors.push('Jurusan wajib dengan minimal 2 karakter');
        }

        if (errors.length) return res.status(400).json({ errors });
        next();
    }

};


if (tgl !== undefined && isNaN(Date.parse(tgl))) {
      errors.push('Tanggal harus valid');
    }

    const jurusanList = ['IPA', 'IPS', 'Bahasa', 'Teknik'];
    if (jurusan !== undefined && !jurusanList.includes(jurusan)) {
      errors.push('Jurusan harus dipilih dari daftar yang tersedia');
    }