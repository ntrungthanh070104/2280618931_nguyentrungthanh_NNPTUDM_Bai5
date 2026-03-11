const express = require('express');
const router = express.Router();
const Role = require('../schemas/Role');
const User = require('../schemas/User');

// 1. GET ALL ROLE (Chỉ lấy các Role chưa bị xoá mềm)
router.get('/', async (req, res) => {
    try {
        const roles = await Role.find({ isDeleted: false });
        res.json(roles);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// 2. GET ROLE THEO ID
router.get('/:id', async (req, res) => {
    try {
        const role = await Role.findOne({ _id: req.params.id, isDeleted: false });
        if (!role) return res.status(404).json({ message: "Không tìm thấy Role" });
        res.json(role);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// THỰC HIỆN YÊU CẦU 4: Lấy tất cả user có role là id
router.get('/:id/users', async (req, res) => {
    try {
        // Tìm các user có role khớp với id truyền lên và chưa bị xoá
        const users = await User.find({ role: req.params.id, isDeleted: false }).populate('role');
        res.json(users);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// 3. CREATE ROLE (POST)
router.post('/', async (req, res) => {
    try {
        const role = new Role(req.body);
        await role.save();
        res.status(201).json(role);
    } catch (err) { res.status(400).json({ error: err.message }); }
});

// 4. UPDATE ROLE (PUT)
router.put('/:id', async (req, res) => {
    try {
        const role = await Role.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            req.body,
            { new: true } // Trả về data mới sau khi update
        );
        res.json(role);
    } catch (err) { res.status(400).json({ error: err.message }); }
});

// 5. XOÁ MỀM ROLE (DELETE)
router.delete('/:id', async (req, res) => {
    try {
        const role = await Role.findByIdAndUpdate(req.params.id, { isDeleted: true }, { new: true });
        res.json({ message: "Đã xoá mềm thành công", role });
    } catch (err) { res.status(400).json({ error: err.message }); }
});

module.exports = router;