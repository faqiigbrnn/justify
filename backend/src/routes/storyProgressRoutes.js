const express = require('express');
const router = express.Router();

const {
    getStoryProgress,
    updateStoryProgress
} = require('../controller/storyProgressController');

const verifyToken = require('../middleware/authMiddleware');

// Mengambil progres cerita pengguna
router.get('/', verifyToken, getStoryProgress);

// Menyimpan atau memperbarui progres cerita
router.put('/', verifyToken, updateStoryProgress);

module.exports = router;