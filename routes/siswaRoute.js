const express = require("express");
const router = express.Router();

// deklarasi controller dan middleware siswa yang sudah dibuat 
const siswaController = require('../controllers/siswaController');
const {validateSiswaCreate, validateSiswaUpdate} = require('../middlewares/validation')

// nuat router nya supaya bisa jalan Rest API nya
router.get('/', siswaController.getAll);
router.get('/:kode', siswaController.getBykode);
router.post('/', validateSiswaCreate, siswaController.create);
router.put('/:kode', siswaController.update);
router.delete('/:kode', siswaController.delete);

module.exports = router;


