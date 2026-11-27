const bcrypt = require('bcryptjs');
const pool = require('../config/db');

// GET profil pengguna
const getProfile = async (req, res) => {
    try {
        const userId = req.user.id;

        const result = await pool.query(
            `SELECT id, full_name, email, created_at, updated_at
             FROM users
             WHERE id = $1`,
            [userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'User not found!'
            });
        }

        res.status(200).json({
            message: 'Profile retrieved successfully!',
            user: result.rows[0]
        });

    } catch (error) {
        console.error('Get profile error:', error);

        res.status(500).json({
            message: 'Internal server error!'
        });
    }
};


// UPDATE profil pengguna
const updateProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const { full_name, email } = req.body;

        // Validasi input
        if (!full_name || !email) {
            return res.status(400).json({
                message: 'Full name and email are required!'
            });
        }

        const cleanName = full_name.trim();
        const cleanEmail = email.trim();

        if (!cleanName || !cleanEmail) {
            return res.status(400).json({
                message: 'Full name and email cannot be empty!'
            });
        }

        if (cleanName.length > 100 || cleanEmail.length > 255) {
            return res.status(400).json({
                message: 'Input exceeds the maximum allowed length!'
            });
        }

        // Validasi format email sederhana
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(cleanEmail)) {
            return res.status(400).json({
                message: 'Invalid email format!'
            });
        }

        // Cek apakah email digunakan pengguna lain
        const existingUser = await pool.query(
            `SELECT id FROM users
             WHERE email = $1 AND id != $2`,
            [cleanEmail, userId]
        );

        if (existingUser.rows.length > 0) {
            return res.status(409).json({
                message: 'Email is already used by another account!'
            });
        }

        // Update profil
        const result = await pool.query(
            `UPDATE users
             SET full_name = $1,
                 email = $2,
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $3
             RETURNING id, full_name, email, created_at, updated_at`,
            [cleanName, cleanEmail, userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'User not found!'
            });
        }

        res.status(200).json({
            message: 'Profile updated successfully!',
            user: result.rows[0]
        });

    } catch (error) {
        console.error('Update profile error:', error);

        // Antisipasi jika terjadi konflik unique email
        if (error.code === '23505') {
            return res.status(409).json({
                message: 'Email is already registered!'
            });
        }

        res.status(500).json({
            message: 'Internal server error!'
        });
    }
};


const changePassword = async (req, res) => {
    try {
        const { oldPassword, newPassword } = req.body;

        if (!oldPassword || !newPassword) {
            return res.status(400).json({
                message: 'Semua kolom password wajib diisi.'
            });
        }

        if (newPassword.length < 8) {
            return res.status(400).json({
                message: 'Password baru minimal 8 karakter.'
            });
        }

        const result = await pool.query(
            'SELECT password_hash FROM users WHERE id = $1',
            [req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Pengguna tidak ditemukan.'
            });
        }

        const isMatch = await bcrypt.compare(
            oldPassword,
            result.rows[0].password_hash
        );

        if (!isMatch) {
            return res.status(400).json({
                message: 'Password lama tidak sesuai.'
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        await pool.query(
            'UPDATE users SET password_hash = $1 WHERE id = $2',
            [hashedPassword, req.user.id]
        );

        res.json({
            message: 'Password berhasil diperbarui.'
        });

    } catch (error) {
        console.error('Gagal mengubah password:', error);

        res.status(500).json({
            message: 'Terjadi kesalahan pada server.'
        });
    }
};

module.exports = {
    getProfile,
    updateProfile,
    changePassword
};
