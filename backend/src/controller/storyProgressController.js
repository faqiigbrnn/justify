const pool = require('../config/db');

const getStoryProgress = async (req, res) => {
    try {
        const userId = req.user.id;

        const result = await pool.query(
            `SELECT
                sp.id,
                sp.story_id,
                ls.title,
                ls.theme,
                sp.last_scene,
                sp.is_completed,
                sp.updated_at
             FROM story_progress sp
             JOIN legal_stories ls ON sp.story_id = ls.id
             WHERE sp.user_id = $1
             ORDER BY sp.updated_at DESC`,
            [userId]
        );

        res.status(200).json({
            message: 'Story progress retrieved successfully!',
            progress: result.rows
        });

    } catch (error) {
        console.error('Get story progress error:', error);

        res.status(500).json({
            message: 'Internal server error!'
        });
    }
};


const updateStoryProgress = async (req, res) => {
    try {
        const userId = req.user.id;
        const { theme, last_scene, is_completed } = req.body;

        if (!theme || !Number.isInteger(last_scene) || last_scene < 1) {
            return res.status(400).json({
                message: 'Invalid story progress data!'
            });
        }


        const storyResult = await pool.query(
            'SELECT id FROM legal_stories WHERE theme = $1',
            [theme]
        );

        if (storyResult.rows.length === 0) {
            return res.status(404).json({
                message: 'Story not found!'
            });
        }

        const storyId = storyResult.rows[0].id;


        const result = await pool.query(
            `INSERT INTO story_progress
                (user_id, story_id, last_scene, is_completed, updated_at)
             VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP)
             ON CONFLICT (user_id, story_id)
             DO UPDATE SET
                last_scene = EXCLUDED.last_scene,
                is_completed = EXCLUDED.is_completed,
                updated_at = CURRENT_TIMESTAMP
             RETURNING *`,
            [
                userId,
                storyId,
                last_scene,
                Boolean(is_completed)
            ]
        );

        res.status(200).json({
            message: 'Story progress saved successfully!',
            progress: result.rows[0]
        });

    } catch (error) {
        console.error('Update story progress error:', error);

        res.status(500).json({
            message: 'Internal server error!'
        });
    }
};

module.exports = {
    getStoryProgress,
    updateStoryProgress
};