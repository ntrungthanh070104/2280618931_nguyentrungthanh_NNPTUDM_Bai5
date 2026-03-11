const express = require('express');
const router = express.Router();
const User = require('../schemas/User');

// Lấy danh sách (GET ALL)
router.get('/', async (req, res) => {
    try {
        let query = { isDeleted: false };
        if (req.query.username) {
            query.username = { $regex: req.query.username, $options: 'i' };
        }
        const users = await User.find(query).populate('role');
        res.json(users);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// Thêm mới User (POST) - ĐÂY LÀ PHẦN SẼ GIẢI QUYẾT LỖI 404 CỦA BẠN
router.post('/', async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();
        res.status(201).json(user);
    } catch (err) { res.status(400).json({ error: err.message }); }
});

// API Kích hoạt (POST /enable)
router.post('/enable', async (req, res) => {
    try {
        const { email, username } = req.body;
        const user = await User.findOneAndUpdate(
            { email: email, username: username, isDeleted: false },
            { status: true },
            { new: true }
        );
        if (!user) return res.status(404).json({ message: "Sai thông tin" });
        res.json({ message: "Kích hoạt thành công", user });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// API Vô hiệu hoá (POST /disable)
router.post('/disable', async (req, res) => {
    try {
        const { email, username } = req.body;
        const user = await User.findOneAndUpdate(
            { email: email, username: username, isDeleted: false },
            { status: false },
            { new: true }
        );
        if (!user) return res.status(404).json({ message: "Sai thông tin" });
        res.json({ message: "Vô hiệu hoá thành công", user });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// Xoá mềm User (DELETE)
router.delete('/:id', async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(req.params.id, { isDeleted: true }, { new: true });
        res.json({ message: "Đã xoá mềm thành công", user });
    } catch (err) { res.status(400).json({ error: err.message }); }
});

module.exports = router;