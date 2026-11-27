const express = require('express');
const router = express.Router();

const {
    getAllStories,
    getStoryByTheme,
    createStory,
    updateStory,
    deleteStory,
    getUserProgress,
    getUserStoryProgress,
    saveStoryProgress,
    resetStoryProgress
} = require('../controller/legalStoriesController');
const verifyToken = require('../middleware/authMiddleware');

// Progress routes (wajib login / pakai JWT token)
router.get('/progress/me', verifyToken, getUserProgress);
router.get('/progress/:theme', verifyToken, getUserStoryProgress);
router.post('/progress', verifyToken, saveStoryProgress);
router.delete('/progress/:theme', verifyToken, resetStoryProgress);

// Legal stories routes
router.get('/', getAllStories);
router.get('/:theme', getStoryByTheme);
router.post('/', verifyToken, createStory);
router.put('/:id', verifyToken, updateStory);
router.delete('/:id', verifyToken, deleteStory);

module.exports = router;
