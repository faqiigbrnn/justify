const express = require('express');
const router = express.Router();

const {
    getProfile,
    updateProfile,
    changePassword
} = require('../controller/userController');

const verifyToken = require('../middleware/authMiddleware');

// Mendapatkan profil pengguna
router.get('/profile', verifyToken, getProfile);

// Memperbarui profil pengguna
router.put('/profile', verifyToken, updateProfile);

router.put('/change-password', verifyToken, changePassword);
module.exports = router;