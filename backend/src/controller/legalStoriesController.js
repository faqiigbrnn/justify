const pool = require('../config/db');

// 1. Ambil semua daftar Legal Stories
const getAllStories = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT id, title, theme, description, created_at, updated_at FROM legal_stories ORDER BY id ASC'
        );

        res.status(200).json({
            message: 'Legal stories retrieved successfully!',
            stories: result.rows
        });
    } catch (error) {
        console.error('Get all stories error:', error);
        res.status(500).json({
            message: 'Internal server error!'
        });
    }
};

// 2. Ambil detail 1 Legal Story berdasarkan theme (slug)
const getStoryByTheme = async (req, res) => {
    try {
        const { theme } = req.params;

        const result = await pool.query(
            'SELECT id, title, theme, description, created_at, updated_at FROM legal_stories WHERE theme = $1',
            [theme]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Legal story not found!'
            });
        }

        res.status(200).json({
            message: 'Legal story retrieved successfully!',
            story: result.rows[0]
        });
    } catch (error) {
        console.error('Get story by theme error:', error);
        res.status(500).json({
            message: 'Internal server error!'
        });
    }
};

// 3. Tambah Legal Story baru
const createStory = async (req, res) => {
    try {
        const { title, theme, description } = req.body;

        if (!title || !theme) {
            return res.status(400).json({
                message: 'Title and theme are required!'
            });
        }

        const result = await pool.query(
            `INSERT INTO legal_stories (title, theme, description)
             VALUES ($1, $2, $3)
             RETURNING id, title, theme, description, created_at, updated_at`,
            [title, theme, description || null]
        );

        res.status(201).json({
            message: 'Legal story created successfully!',
            story: result.rows[0]
        });
    } catch (error) {
        if (error.code === '23505') {
            return res.status(409).json({
                message: 'Story with this theme already exists!'
            });
        }
        console.error('Create story error:', error);
        res.status(500).json({
            message: 'Internal server error!'
        });
    }
};

// 4. Update Legal Story berdasarkan id
const updateStory = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, theme, description } = req.body;

        const existing = await pool.query('SELECT * FROM legal_stories WHERE id = $1', [id]);
        if (existing.rows.length === 0) {
            return res.status(404).json({
                message: 'Legal story not found!'
            });
        }

        const current = existing.rows[0];
        const result = await pool.query(
            `UPDATE legal_stories
             SET title = $1,
                 theme = $2,
                 description = $3,
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $4
             RETURNING id, title, theme, description, created_at, updated_at`,
            [
                title || current.title,
                theme || current.theme,
                description !== undefined ? description : current.description,
                id
            ]
        );

        res.status(200).json({
            message: 'Legal story updated successfully!',
            story: result.rows[0]
        });
    } catch (error) {
        if (error.code === '23505') {
            return res.status(409).json({
                message: 'Story with this theme already exists!'
            });
        }
        console.error('Update story error:', error);
        res.status(500).json({
            message: 'Internal server error!'
        });
    }
};

// 5. Hapus Legal Story berdasarkan id
const deleteStory = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'DELETE FROM legal_stories WHERE id = $1 RETURNING id, title, theme',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Legal story not found!'
            });
        }

        res.status(200).json({
            message: 'Legal story deleted successfully!',
            story: result.rows[0]
        });
    } catch (error) {
        console.error('Delete story error:', error);
        res.status(500).json({
            message: 'Internal server error!'
        });
    }
};

// 6. Ambil semua progress story milik user yang sedang login
const getUserProgress = async (req, res) => {
    try {
        const userId = req.user.id;

        const result = await pool.query(
            `SELECT
                ls.id AS story_id,
                ls.title,
                ls.theme,
                ls.description,
                COALESCE(sp.last_scene, 1) AS last_scene,
                COALESCE(sp.is_completed, FALSE) AS is_completed,
                sp.updated_at AS last_played_at
             FROM legal_stories ls
             LEFT JOIN story_progress sp
                ON ls.id = sp.story_id AND sp.user_id = $1
             ORDER BY ls.id ASC`,
            [userId]
        );

        const totalStories = result.rows.length;
        const completedStories = result.rows.filter((row) => row.is_completed).length;

        res.status(200).json({
            message: 'User story progress retrieved successfully!',
            summary: {
                totalStories,
                completedStories
            },
            progress: result.rows
        });
    } catch (error) {
        console.error('Get user progress error:', error);
        res.status(500).json({
            message: 'Internal server error!'
        });
    }
};

// 7. Ambil progress user untuk 1 story tertentu berdasarkan theme
const getUserStoryProgress = async (req, res) => {
    try {
        const userId = req.user.id;
        const { theme } = req.params;

        const result = await pool.query(
            `SELECT
                ls.id AS story_id,
                ls.title,
                ls.theme,
                COALESCE(sp.last_scene, 1) AS last_scene,
                COALESCE(sp.is_completed, FALSE) AS is_completed,
                sp.updated_at AS last_played_at
             FROM legal_stories ls
             LEFT JOIN story_progress sp
                ON ls.id = sp.story_id AND sp.user_id = $1
             WHERE ls.theme = $2`,
            [userId, theme]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Legal story not found!'
            });
        }

        res.status(200).json({
            message: 'Story progress retrieved successfully!',
            progress: result.rows[0]
        });
    } catch (error) {
        console.error('Get user story progress error:', error);
        res.status(500).json({
            message: 'Internal server error!'
        });
    }
};

// 8. Simpan atau update progress scene user
const saveStoryProgress = async (req, res) => {
    try {
        const userId = req.user.id;
        const { story_id, theme, last_scene, is_completed } = req.body;

        if (!story_id && !theme) {
            return res.status(400).json({
                message: 'story_id or theme is required!'
            });
        }

        let targetStoryId = story_id;

        if (!targetStoryId && theme) {
            const storyResult = await pool.query(
                'SELECT id FROM legal_stories WHERE theme = $1',
                [theme]
            );

            if (storyResult.rows.length === 0) {
                return res.status(404).json({
                    message: 'Legal story not found!'
                });
            }

            targetStoryId = storyResult.rows[0].id;
        }

        const sceneNumber = Number.isInteger(Number(last_scene)) && Number(last_scene) > 0
            ? Number(last_scene)
            : 1;
        const completedFlag = Boolean(is_completed);

        const result = await pool.query(
            `INSERT INTO story_progress (user_id, story_id, last_scene, is_completed, updated_at)
             VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP)
             ON CONFLICT (user_id, story_id)
             DO UPDATE SET
                last_scene = EXCLUDED.last_scene,
                is_completed = (story_progress.is_completed OR EXCLUDED.is_completed),
                updated_at = CURRENT_TIMESTAMP
             RETURNING id, user_id, story_id, last_scene, is_completed, created_at, updated_at`,
            [userId, targetStoryId, sceneNumber, completedFlag]
        );

        res.status(200).json({
            message: 'Story progress saved successfully!',
            progress: result.rows[0]
        });
    } catch (error) {
        console.error('Save story progress error:', error);
        res.status(500).json({
            message: 'Internal server error!'
        });
    }
};

// 9. Reset progress story user untuk mengulang dari awal
const resetStoryProgress = async (req, res) => {
    try {
        const userId = req.user.id;
        const { theme } = req.params;

        const storyResult = await pool.query(
            'SELECT id FROM legal_stories WHERE theme = $1',
            [theme]
        );

        if (storyResult.rows.length === 0) {
            return res.status(404).json({
                message: 'Legal story not found!'
            });
        }

        const storyId = storyResult.rows[0].id;

        const result = await pool.query(
            `INSERT INTO story_progress (user_id, story_id, last_scene, is_completed, updated_at)
             VALUES ($1, $2, 1, FALSE, CURRENT_TIMESTAMP)
             ON CONFLICT (user_id, story_id)
             DO UPDATE SET
                last_scene = 1,
                is_completed = FALSE,
                updated_at = CURRENT_TIMESTAMP
             RETURNING id, user_id, story_id, last_scene, is_completed, updated_at`,
            [userId, storyId]
        );

        res.status(200).json({
            message: 'Story progress reset successfully!',
            progress: result.rows[0]
        });
    } catch (error) {
        console.error('Reset story progress error:', error);
        res.status(500).json({
            message: 'Internal server error!'
        });
    }
};

module.exports = {
    getAllStories,
    getStoryByTheme,
    createStory,
    updateStory,
    deleteStory,
    getUserProgress,
    getUserStoryProgress,
    saveStoryProgress,
    resetStoryProgress
};
